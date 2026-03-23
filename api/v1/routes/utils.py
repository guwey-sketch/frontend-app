# utils.py

import datetime
import os
import random
import string
import uuid

def generate_hex_color():
    return '#{:06x}'.format(random.randint(0, 0xFFFFFF))

def generate_password(length: int = 12):
    all_characters = string.ascii_letters + string.digits + string.punctuation
    return ''.join(random.choice(all_characters) for _ in range(length))

def generate_uuid():
    return str(uuid.uuid4())

def get_current_timestamp():
    return datetime.datetime.now().strftime('%Y-%m-%d %H:%M:%S')

def get_file_extension(filename: str):
    return os.path.splitext(filename)[1]

def slugify(text: str):
    return '-'.join(word.lower() for word in text.split())

def get_random_int(min_value: int = 0, max_value: int = 100):
    return random.randint(min_value, max_value)