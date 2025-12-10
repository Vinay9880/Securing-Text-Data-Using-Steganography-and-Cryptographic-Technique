# backend/stegano.py
from PIL import Image
import numpy as np

def encode(image_path: str, message: str, output_path: str):
    """
    Bi-LSB: embed message string (ASCII) into image. Appends sentinel '====='.
    """
    try:
        img = Image.open(image_path).convert('RGB')
        data = np.array(img)
        message = str(message) + "====="
        binary_message = ''.join(format(ord(c), '08b') for c in message)
        flat = data.flatten()

        if len(binary_message) > len(flat):
            raise ValueError("Message too long for this image.")

        # Bi-LSB: alternate storing bits in LSB and 2nd-LSB
        for i, bit in enumerate(binary_message):
            b = int(bit)
            if i % 2 == 0:
                flat[i] = (flat[i] & 0b11111110) | b
            else:
                flat[i] = (flat[i] & 0b11111101) | (b << 1)

        encoded = flat.reshape(data.shape)
        Image.fromarray(encoded.astype('uint8'), 'RGB').save(output_path)
        print(f"[✅] Encoded image saved to {output_path}")
    except Exception as e:
        print("[❌ ENCODE ERROR]", e)
        raise

def decode(image_path: str) -> str:
    """
    Extract message encoded by the Bi-LSB scheme. Stops at sentinel '====='.
    """
    try:
        img = Image.open(image_path).convert('RGB')
        data = np.array(img).flatten()

        bits = []
        chars = []
        for i in range(len(data)):
            if i % 2 == 0:
                bits.append(str(data[i] & 1))
            else:
                bits.append(str((data[i] >> 1) & 1))

            if len(bits) % 8 == 0:
                byte = bits[-8:]
                try:
                    ch = chr(int(''.join(byte), 2))
                except Exception:
                    continue
                chars.append(ch)
                if ''.join(chars[-5:]) == "=====":
                    break

        message = ''.join(chars).replace("=====", "")
        return message.strip()
    except Exception as e:
        print(f"[Decode Error] {e}")
        return ""
