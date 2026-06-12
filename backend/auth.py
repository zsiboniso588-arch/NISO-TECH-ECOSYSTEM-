import bcrypt

password = "NisoPassword123"

hashed = bcrypt.hashpw( password.encode(), bcrypt.gensalt() )

if __name__ == "__main__":
    print(hashed)
