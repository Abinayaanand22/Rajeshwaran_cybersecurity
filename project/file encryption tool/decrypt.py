from utils import decrypt_text

def decrypt_file(file_name, key):

    try:
        with open(file_name, "r") as file:
            text = file.read()

        decrypted_text = decrypt_text(text, key)

        with open("decrypted_" + file_name, "w") as file:
            file.write(decrypted_text)

        print("File decrypted successfully!")

    except FileNotFoundError:
        print("File not found.")