#!/usr/bin/env python3
"""
Quy chuẩn địa chỉ VNeID:
Số nhà + Tên đường là 1 đơn vị duy nhất (KHÔNG CÓ DẤU PHẨY ngăn cách).
Ví dụ sai: 26/6H, Đường Quang Trung
Ví dụ đúng: 26/6H Đường Quang Trung
"""
import sys
import re

def clean_address(text):
    # Thay thế dấu phẩy giữa số nhà/tổ/ấp và tên đường/phố/đơn vị
    pattern = r'(\b\d+[\w\/-]*),\s*(Đường|đường|Phố|phố|Ấp|ấp|Tổ|tổ)'
    return re.sub(pattern, r'\1 \2', text)

if __name__ == '__main__':
    if len(sys.argv) > 1:
        inp = " ".join(sys.argv[1:])
        print("Địa chỉ sau chuẩn hóa:")
        print(clean_address(inp))
    else:
        print("Usage: standardize_address.py <dia_chi>")
