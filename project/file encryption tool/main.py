from encrypt import encrypt_file
from decrypt import decrypt_file

print("===== Simple File Encryption Tool =====")

print("1. Encrypt File")
print("2. Decrypt File")

choice = input("Enter your choice (1/2): ")

file_name = input("Enter file name: ")
key = int(input("Enter encryption key (number): "))

if choice == "1":
    encrypt_file(file_name, key)

elif choice == "2":
    decrypt_file(file_name, key)

else:
    print("Invalid Choice")