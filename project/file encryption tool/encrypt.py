from utils import encrypt_text

def encrypt_file(file_name, key):

    try:
        with open(file_name, "r") as file:
            text = file.read()

        encrypted_text = encrypt_text(text, key)

        with open("encrypted_" + file_name, "w") as file:
            file.write(encrypted_text)

        print("File encrypted successfully!")

    except FileNotFoundError:
        print("File not found.")