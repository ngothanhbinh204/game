
import brotli
from pathlib import Path

build_dir = Path("./Build")

for file in build_dir.glob("*.br"):
    output_file = file.with_suffix("")

    try:
        data = file.read_bytes()
        decompressed = brotli.decompress(data)

        output_file.write_bytes(decompressed)

        print(f"[SUCCESS] {file.name} -> {output_file.name}")

    except Exception as e:
        print(f"[ERROR] {file.name}: {e}")

print("Decompression completed!")
