import struct, zlib, math

def unfilter_png(raw, w, h, bpp=4):
    stride = 1 + w * bpp
    recon = bytearray(h * w * bpp)
    def paeth(a, b, c):
        p = a + b - c
        pa = abs(p - a)
        pb = abs(p - b)
        pc = abs(p - c)
        if pa <= pb and pa <= pc: return a
        elif pb <= pc: return b
        else: return c
    for r in range(h):
        filter_type = raw[r * stride]
        row_raw = raw[r * stride + 1 : (r + 1) * stride]
        recon_row_start = r * w * bpp
        prior_row_start = (r - 1) * w * bpp if r > 0 else None
        for c in range(w * bpp):
            filt_x = row_raw[c]
            recon_a = recon[recon_row_start + c - bpp] if c >= bpp else 0
            recon_b = recon[prior_row_start + c] if prior_row_start is not None else 0
            recon_c = recon[prior_row_start + c - bpp] if prior_row_start is not None and c >= bpp else 0
            if filter_type == 0: val = filt_x
            elif filter_type == 1: val = filt_x + recon_a
            elif filter_type == 2: val = filt_x + recon_b
            elif filter_type == 3: val = filt_x + ((recon_a + recon_b) >> 1)
            elif filter_type == 4: val = filt_x + paeth(recon_a, recon_b, recon_c)
            recon[recon_row_start + c] = val & 0xFF
    return recon

def make_png(pixels, w, h):
    raw_scanlines = bytearray()
    for y in range(h):
        raw_scanlines.append(0) # filter 0 (None)
        raw_scanlines.extend(pixels[y*w*4 : (y+1)*w*4])
    
    compressed = zlib.compress(bytes(raw_scanlines), level=9)
    
    def chunk(tag, data):
        c = tag + data
        crc = zlib.crc32(c) & 0xffffffff
        return struct.pack('>I', len(data)) + c + struct.pack('>I', crc)
    
    ihdr = struct.pack('>IIBBBBB', w, h, 8, 6, 0, 0, 0)
    out = b'\x89PNG\r\n\x1a\n' + chunk(b'IHDR', ihdr) + chunk(b'IDAT', compressed) + chunk(b'IEND', b'')
    return out

def process():
    src_path = 'mcq-app/src/assets/favicon.png'
    with open(src_path, 'rb') as f:
        data = f.read()

    pos = 8
    idat_data = b''
    while pos < len(data):
        length, chunk_type = struct.unpack('>I4s', data[pos:pos+8])
        pos += 8
        content = data[pos:pos+length]
        pos += length + 4
        if chunk_type == b'IDAT':
            idat_data += content

    raw = zlib.decompress(idat_data)
    orig_w, orig_h = 820, 820
    orig_pixels = unfilter_png(raw, orig_w, orig_h)

    # 512x512 resolution for crisp high-DPI display on retina screens & browser tabs
    OUT_SIZE = 512
    # Padding: the artwork spans 730x742. Scale it so it has pleasant ~64px padding inside 512x512
    scale = 384.0 / 742.0
    target_cx, target_cy = 256.0, 256.0
    src_cx, src_cy = 406.5, 401.0

    out_pixels = bytearray(OUT_SIZE * OUT_SIZE * 4)
    # 21% corner radius (~108px out of 512) for a sleek modern rounded card look
    radius = 108.0
    half_w, half_h = OUT_SIZE / 2.0, OUT_SIZE / 2.0

    for y in range(OUT_SIZE):
        py = y + 0.5
        dy = abs(py - half_h) - (half_h - radius)
        for x in range(OUT_SIZE):
            px = x + 0.5
            dx = abs(px - half_w) - (half_w - radius)
            
            if dx > 0 and dy > 0:
                dist = math.sqrt(dx*dx + dy*dy) - radius
            else:
                dist = max(dx, dy) - radius
                
            card_alpha = min(max(0.5 - dist, 0.0), 1.0)
            idx = (y * OUT_SIZE + x) * 4
            if card_alpha <= 0:
                out_pixels[idx:idx+4] = b'\x00\x00\x00\x00'
                continue
                
            src_x = src_cx + (px - target_cx) / scale
            src_y = src_cy + (py - target_cy) / scale
            
            if 0 <= src_x < orig_w - 1 and 0 <= src_y < orig_h - 1:
                x0 = int(src_x)
                y0 = int(src_y)
                fx = src_x - x0
                fy = src_y - y0
                
                def get_p(ix, iy):
                    i = (iy * orig_w + ix) * 4
                    return orig_pixels[i], orig_pixels[i+1], orig_pixels[i+2]
                    
                p00 = get_p(x0, y0)
                p10 = get_p(x0+1, y0)
                p01 = get_p(x0, y0+1)
                p11 = get_p(x0+1, y0+1)
                
                r = (1-fx)*(1-fy)*p00[0] + fx*(1-fy)*p10[0] + (1-fx)*fy*p01[0] + fx*fy*p11[0]
                g = (1-fx)*(1-fy)*p00[1] + fx*(1-fy)*p10[1] + (1-fx)*fy*p01[1] + fx*fy*p11[1]
                b = (1-fx)*(1-fy)*p00[2] + fx*(1-fy)*p10[2] + (1-fx)*fy*p01[2] + fx*fy*p11[2]
            else:
                r, g, b = 255.0, 255.0, 255.0
                
            final_a = int(round(card_alpha * 255.0))
            out_pixels[idx] = int(round(r))
            out_pixels[idx+1] = int(round(g))
            out_pixels[idx+2] = int(round(b))
            out_pixels[idx+3] = final_a

    png_data = make_png(out_pixels, OUT_SIZE, OUT_SIZE)
    
    # Save to public/favicon.png, public/logo.png, and public/favicon.ico
    with open('mcq-app/public/favicon.png', 'wb') as f:
        f.write(png_data)
    with open('mcq-app/public/logo.png', 'wb') as f:
        f.write(png_data)
    with open('mcq-app/public/favicon.ico', 'wb') as f:
        f.write(png_data)
    print('Successfully generated rounded favicon in mcq-app/public/ !')

if __name__ == '__main__':
    process()
