import os

folder = "./static/photos"  # current directory

files = [f for f in os.listdir(folder) if f.lower().endswith(".jpeg")]
files.sort()  # keeps order predictable

for i, filename in enumerate(files, start=1):
    new_name = f"{i}.jpg"
    os.rename(
        os.path.join(folder, filename),
        os.path.join(folder, new_name)
    )

print("Renaming complete.")
