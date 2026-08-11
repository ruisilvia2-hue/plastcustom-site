#!/usr/bin/env python3
"""
Rename image files to ASCII-only names for WebDev storage compatibility.

WebDev storage requires ASCII-only filenames (no accents, spaces, or special chars).
This script renames files in a directory to safe ASCII names.

Usage:
    python rename_images_to_ascii.py /path/to/images/
    
Examples:
    Input: Sacola-Alça-Camiseta.png
    Output: alca-1.png
    
    Input: Saquinhos PP de vários tamanhos.png
    Output: saquinho-2.png
"""

import os
import sys
import unicodedata
from pathlib import Path


def remove_accents(text):
    """Remove accents from text."""
    nfd = unicodedata.normalize('NFD', text)
    return ''.join(char for char in nfd if unicodedata.category(char) != 'Mn')


def slugify(text):
    """Convert text to ASCII-safe slug."""
    # Remove accents
    text = remove_accents(text)
    # Convert to lowercase
    text = text.lower()
    # Replace spaces and special chars with hyphens
    text = ''.join(c if c.isalnum() else '-' for c in text)
    # Remove multiple consecutive hyphens
    while '--' in text:
        text = text.replace('--', '-')
    # Strip leading/trailing hyphens
    text = text.strip('-')
    return text


def rename_images(directory):
    """Rename all image files in directory to ASCII-safe names."""
    path = Path(directory)
    
    if not path.exists():
        print(f"❌ Directory not found: {directory}")
        return False
    
    image_extensions = {'.png', '.jpg', '.jpeg', '.gif', '.webp', '.bmp'}
    files = [f for f in path.iterdir() if f.suffix.lower() in image_extensions]
    
    if not files:
        print(f"⚠️  No image files found in {directory}")
        return False
    
    print(f"📁 Found {len(files)} image files")
    print()
    
    counter = {}
    renamed_count = 0
    
    for file in sorted(files):
        # Get base name without extension
        base_name = slugify(file.stem)
        ext = file.suffix.lower()
        
        # Track counter for each base name
        if base_name not in counter:
            counter[base_name] = 1
        else:
            counter[base_name] += 1
        
        # Create new filename with counter
        new_name = f"{base_name}-{counter[base_name]}{ext}"
        new_path = file.parent / new_name
        
        # Skip if file already has ASCII name
        if file.name == new_name:
            print(f"✓ {file.name} (already ASCII)")
            continue
        
        # Rename file
        try:
            file.rename(new_path)
            print(f"✓ {file.name} → {new_name}")
            renamed_count += 1
        except Exception as e:
            print(f"✗ {file.name} (error: {e})")
    
    print()
    print(f"✅ Renamed {renamed_count} files successfully")
    return True


if __name__ == '__main__':
    if len(sys.argv) < 2:
        print("Usage: python rename_images_to_ascii.py <directory>")
        print()
        print("Example:")
        print("  python rename_images_to_ascii.py /home/ubuntu/upload/")
        sys.exit(1)
    
    directory = sys.argv[1]
    rename_images(directory)
