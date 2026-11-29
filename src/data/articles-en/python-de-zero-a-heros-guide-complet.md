**From Zero to Hero**

> "Code is like poetry: every word counts, every line tells a story."
> - Guido van Rossum, creator of Python

## Table of contents

**Preface**  
**1. Introduction to Python**  
**2. Installation and configuration**  
**3. Language basics**  
**4. Control structures**  
**5. Built-in data structures**  
**6. Functions**  
**7. Error and exception handling**  
**8. Files and input/output**  
**9. Object-oriented programming**  
**10. Modules and packages**  
**11. The standard library**  
**12. Virtual environments**  
**13. Unit tests**  
**14. Debugging and profiling**  
**15. Advanced functions**  
**16. Functional programming**  
**17. Concurrency**  
**18. Working with APIs**  
**19. Databases**  
**20. Web scraping**  
**21. Packaging and distribution**  
**22. Best practices**  
**23. Revision sheet**  
**24. Conclusion**

---

## Preface

Welcome to **Python from Zero to Hero**.

This guide was designed to take you step by step, from your first script to mastering advanced concepts.
Python is a simple, readable and extremely powerful language.

Our approach: **practical, progressive, with exercises in every chapter**.

> An expert was once a beginner. Every line you write brings you closer to the hero.

---

## 1. Introduction to Python

### 1.1 Why Python?

- Simplicity: syntax close to English
- Versatility: web, data, AI, automation, games
- Huge community: thousands of libraries
- Interpreted: no compilation, instant testing

### 1.2 History and philosophy

Created by **Guido van Rossum** in 1991.

- Readable and explicit
- Batteries included (rich standard library)
- One obvious way to do things

### 1.3 Fields of application

- Web development (Django, Flask)
- Data science (Pandas, NumPy)
- Artificial intelligence (TensorFlow, PyTorch)
- Automation and scripts
- Cybersecurity
- Games (Pygame)

---

## 2. Installation and configuration

### 2.1 Installing Python

Go to [python.org](https://python.org) and download Python 3.12+.

```bash
python --version
# or
python3 --version
```

### 2.2 Editors and environments

- VS Code (recommended)
- PyCharm
- IDLE

### 2.3 First script

Create `hello.py`:

```python
print("Hello, world!")
```

Run it:

```bash
python hello.py
```

**Exercise 1**: Write a script that prints your name and your age.

---

## 3. Language basics

### 3.1 Variables and simple types

```python
age = 25
price = 19.99
name = "Alice"
is_adult = True

x = 10
x = "text"
```

### 3.2 Input / output

```python
name = input("What is your name? ")
print("Hello", name)
print(f"Your name is {name}")
```

### 3.3 Operators

- Arithmetic: `+`, `-`, `*`, `/`, `//`, `%`, `**`
- Comparison: `==`, `!=`, `<`, `>`, `<=`, `>=`
- Logical: `and`, `or`, `not`

### 3.4 Comments

```python
# This is a comment

"""
Multi-line
comment
"""
```

**Exercise 2**: Write a program that asks for two numbers and prints their sum.

---

## 4. Control structures

### 4.1 Conditionals

```python
age = int(input("Age: "))

if age < 18:
    print("Minor")
elif age < 65:
    print("Adult")
else:
    print("Senior")
```

### 4.2 The for loop

```python
fruits = ["apple", "banana", "orange"]
for fruit in fruits:
    print(fruit)

for i in range(5):
    print(i)
```

### 4.3 The while loop

```python
i = 0
while i < 5:
    print(i)
    i += 1
```

### 4.4 break, continue, else

```python
for i in range(10):
    if i == 3:
        continue
    if i == 7:
        break
    print(i)
else:
    print("Loop finished without break")
```

**Exercise 3**: Print the even numbers from 1 to 20.

---

## 5. Built-in data structures

### 5.1 Lists

```python
my_list = [1, 2, 3, "four"]
print(my_list[0])
my_list.append(5)
my_list.remove(2)
sub_list = my_list[1:3]
```

### 5.2 Tuples

```python
point = (10, 20)
x, y = point
```

### 5.3 Dictionaries

```python
person = {
    "name": "Alice",
    "age": 30
}
print(person["name"])
person["city"] = "Paris"
```

### 5.4 Sets

```python
colors = {"red", "green", "blue"}
colors.add("red")
```

### 5.5 Comprehensions

```python
squares = [x**2 for x in range(10)]
squares_dict = {x: x**2 for x in range(5)}
```

**Exercise 4**: Create a list of 10 integers, then print the sum, the max and the min.

---

## 6. Functions

### 6.1 Defining and calling

```python
def say_hello(name):
    """Prints a personalized hello"""
    print(f"Hello {name}")

say_hello("Alice")
```

### 6.2 Parameters and arguments

```python
def greet(name, message="Hello"):
    print(f"{message}, {name}")

greet("Bob")
greet("Bob", message="Hi")
```

### 6.3 Return value

```python
def add(a, b):
    return a + b

result = add(3, 5)
```

### 6.4 Variable scope

- Global variable: defined outside a function
- Local variable: defined inside
- `global` to modify a global (avoid if possible)

### 6.5 Lambda functions

```python
square = lambda x: x**2
print(square(5))
```

**Exercise 5**: Write a function `is_even(n)` that returns `True` if `n` is even.

---

## 7. Error and exception handling

### 7.1 Try / except

```python
try:
    number = int(input("Enter an integer: "))
    print(10 / number)
except ValueError:
    print("This is not a valid integer.")
except ZeroDivisionError:
    print("Division by zero is impossible.")
```

### 7.2 Finally and else

```python
try:
    file = open("data.txt")
except FileNotFoundError:
    print("Missing file")
else:
    print("File opened successfully")
finally:
    print("This block always runs")
```

### 7.3 Raising exceptions

```python
def set_age(age):
    if age < 0:
        raise ValueError("Age cannot be negative")
    return age
```

**Exercise 6**: Ask for two numbers and handle division by zero.

---

## 8. Files and input/output

### 8.1 Reading and writing

```python
with open("test.txt", "w") as f:
    f.write("Line 1\nLine 2")

with open("test.txt", "r") as f:
    content = f.read()
    print(content)

with open("test.txt") as f:
    for line in f:
        print(line.strip())
```

### 8.2 The with context manager

Guarantees that the file is closed automatically.

### 8.3 JSON, CSV

```python
import json, csv

data = {"name": "Alice", "age": 30}
with open("data.json", "w") as f:
    json.dump(data, f)

with open("data.json") as f:
    data2 = json.load(f)

with open("data.csv", "w", newline="") as f:
    writer = csv.writer(f)
    writer.writerow(["name", "age"])
    writer.writerow(["Alice", 30])
```

**Exercise 7**: Read a CSV file of grades and compute the average.

---

## 9. Object-oriented programming

### 9.1 Classes and objects

```python
class Person:
    def __init__(self, name, age):
        self.name = name
        self.age = age

    def introduce(self):
        print(f"I am {self.name}, I am {self.age} years old.")

p = Person("Alice", 30)
p.introduce()
```

### 9.2 Attributes and methods

- `self` = reference to the current instance
- Instance attributes: specific to each object
- Class attributes: shared

### 9.3 Inheritance and polymorphism

```python
class Student(Person):
    def __init__(self, name, age, school):
        super().__init__(name, age)
        self.school = school

    def introduce(self):
        super().introduce()
        print(f"I study at {self.school}")
```

### 9.4 Special methods

```python
class Point:
    def __init__(self, x, y):
        self.x = x
        self.y = y

    def __str__(self):
        return f"({self.x}, {self.y})"

    def __add__(self, other):
        return Point(self.x + other.x, self.y + other.y)
```

### 9.5 Properties and encapsulation

```python
class Circle:
    def __init__(self, radius):
        self._radius = radius

    @property
    def radius(self):
        return self._radius

    @radius.setter
    def radius(self, value):
        if value < 0:
            raise ValueError("Positive radius")
        self._radius = value
```

**Exercise 8**: Create a `BankAccount` class with balance, deposit, withdrawal and display.

---

## 10. Modules and packages

### 10.1 Importing modules

```python
import math
print(math.sqrt(16))

from datetime import datetime
print(datetime.now())

import os as system_os
```

### 10.2 Creating a module

Create `my_module.py`:

```python
def say_hello():
    print("Hello from my module")
```

Usage:

```python
import my_module
my_module.say_hello()
```

### 10.3 Packages and __init__.py

```text
my_package/
    __init__.py
    module_a.py
    module_b.py
```

### 10.4 if __name__ == "__main__"

Lets you run code only if the file is launched directly.

**Exercise 9**: Create a `calculations` package containing `addition` and `multiplication`.

---

## 11. The standard library

### 11.1 os, sys, shutil

```python
import os
print(os.getcwd())
os.mkdir("new_folder")

import sys
print(sys.argv)
```

### 11.2 datetime, time

```python
from datetime import datetime, timedelta
now = datetime.now()
tomorrow = now + timedelta(days=1)

import time
time.sleep(2)
```

### 11.3 random, math, statistics

```python
import random
print(random.randint(1, 10))

import math
print(math.pi, math.factorial(5))

import statistics
grades = [12, 15, 18, 10]
print(statistics.mean(grades))
```

### 11.4 re (regular expressions)

```python
import re
if re.search(r"\d+", "He is 25 years old"):
    print("Number found")
```

### 11.5 collections, itertools

```python
from collections import Counter
counter = Counter("abracadabra")
print(counter)

from itertools import permutations
print(list(permutations([1, 2, 3])))
```

**Exercise 10**: Write a script that generates a random 12-character password.

---

## 12. Virtual environments

### 12.1 venv

```bash
python -m venv myenv
source myenv/bin/activate
# Windows: myenv\Scripts\activate
```

### 12.2 pip and requirements.txt

```bash
pip install requests pandas
pip freeze > requirements.txt
pip install -r requirements.txt
```

**Exercise 11**: Create a virtual environment, install `requests`, then write a simple HTTP script.

---

## 13. Unit tests

### 13.1 unittest

```python
import unittest

def add(a, b):
    return a + b

class TestCalculations(unittest.TestCase):
    def test_add(self):
        self.assertEqual(add(2, 3), 5)
        self.assertEqual(add(-1, 1), 0)

if __name__ == "__main__":
    unittest.main()
```

```bash
python -m unittest test_calculations.py
```

### 13.2 pytest

```bash
pip install pytest
```

```python
def test_addition():
    assert 2 + 2 == 4
```

### 13.3 Code coverage

```bash
pip install coverage
coverage run -m pytest
coverage report
```

**Exercise 12**: Test a `factorial(n)` function with `unittest`.

---

## 14. Debugging and profiling

### 14.1 pdb

```python
import pdb

def buggy(x):
    pdb.set_trace()
    return x / 0
```

Commands: `n`, `c`, `q`, `p variable`.

### 14.2 logging

```python
import logging
logging.basicConfig(level=logging.INFO)
logging.info("Program starting")
logging.error("An error occurred")
```

### 14.3 cProfile

```bash
python -m cProfile my_script.py
```

---

## 15. Advanced functions

### 15.1 Decorators

```python
def stopwatch(func):
    import time
    def wrapper(*args, **kwargs):
        start = time.time()
        result = func(*args, **kwargs)
        end = time.time()
        print(f"{func.__name__} took {end - start:.2f}s")
        return result
    return wrapper

@stopwatch
def long_function():
    sum(range(1000000))
```

### 15.2 Generators (yield)

```python
def countdown(n):
    while n > 0:
        yield n
        n -= 1

for x in countdown(5):
    print(x)
```

### 15.3 Custom context manager

```python
from contextlib import contextmanager

@contextmanager
def open_file(name, mode):
    f = open(name, mode)
    yield f
    f.close()
```

**Exercise 13**: Write a decorator that repeats a function 3 times.

---

## 16. Functional programming

### 16.1 map, filter, reduce

```python
numbers = [1, 2, 3, 4, 5]

squares = list(map(lambda x: x**2, numbers))
evens = list(filter(lambda x: x % 2 == 0, numbers))

from functools import reduce
total = reduce(lambda a, b: a + b, numbers)
```

### 16.2 Advanced comprehensions

```python
matrix = [[1, 2], [3, 4]]
flattened = [x for row in matrix for x in row]
```

---

## 17. Concurrency

### 17.1 Threading

```python
import threading
import time

def print_message(msg):
    time.sleep(1)
    print(msg)

t = threading.Thread(target=print_message, args=("Hello",))
t.start()
t.join()
```

### 17.2 Asyncio

```python
import asyncio

async def say_hello():
    await asyncio.sleep(1)
    print("Hello")

async def main():
    await asyncio.gather(say_hello(), say_hello())

asyncio.run(main())
```

### 17.3 concurrent.futures

```python
from concurrent.futures import ThreadPoolExecutor

def square(x):
    return x * x

with ThreadPoolExecutor() as executor:
    results = executor.map(square, range(10))
```

**Exercise 14**: Download 5 URLs in parallel with `ThreadPoolExecutor`.

---

## 18. Working with APIs

### 18.1 requests

```bash
pip install requests
```

```python
import requests

response = requests.get("https://api.github.com/users/octocat")
if response.status_code == 200:
    data = response.json()
    print(data["login"])
```

### 18.2 JSON and authentication

```python
payload = {"title": "foo", "body": "bar"}
response = requests.post("https://jsonplaceholder.typicode.com/posts", json=payload)
```

### 18.3 Complete example

```python
import requests

API_KEY = "your_key"
url = f"https://api.openweathermap.org/data/2.5/weather?q=Paris&appid={API_KEY}"
r = requests.get(url)
print(r.json()["main"]["temp"])
```

**Exercise 15**: Display the current price of Bitcoin through a public API.

---

## 19. Databases

### 19.1 sqlite3

```python
import sqlite3

conn = sqlite3.connect("example.db")
c = conn.cursor()

c.execute("CREATE TABLE IF NOT EXISTS users (id INTEGER PRIMARY KEY, name TEXT)")
c.execute("INSERT INTO users (name) VALUES (?)", ("Alice",))
conn.commit()

c.execute("SELECT * FROM users")
print(c.fetchall())

conn.close()
```

### 19.2 ORM with SQLAlchemy (introduction)

```python
from sqlalchemy import create_engine, Column, Integer, String
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker

Base = declarative_base()

class User(Base):
    __tablename__ = "users"
    id = Column(Integer, primary_key=True)
    name = Column(String)

engine = create_engine("sqlite:///example.db")
Base.metadata.create_all(engine)
Session = sessionmaker(bind=engine)
session = Session()

session.add(User(name="Bob"))
session.commit()
```

**Exercise 16**: Create `grades.db` with a `students` table (id, name, grade), add 3 students, then print the average.

---

## 20. Web scraping

### 20.1 BeautifulSoup

```bash
pip install beautifulsoup4 requests
```

### 20.2 requests and parsing

```python
import requests
from bs4 import BeautifulSoup

url = "https://example.com"
response = requests.get(url)
soup = BeautifulSoup(response.text, "html.parser")

titles = soup.find_all("h2")
for title in titles:
    print(title.text.strip())
```

**Exercise 17**: Extract all the links of a web page.

---

## 21. Packaging and distribution

### 21.1 setuptools

Create `setup.py`:

```python
from setuptools import setup, find_packages

setup(
    name="my_package",
    version="0.1",
    packages=find_packages(),
    install_requires=["requests"],
    entry_points={
        "console_scripts": [
            "my-command = my_module.main:main",
        ],
    },
)
```

Local installation:

```bash
pip install .
```

### 21.2 PyPI

```bash
pip install twine
python setup.py sdist
twine upload dist/*
```

---

## 22. Best practices

### 22.1 PEP 8

- 4 spaces per level
- Maximum 79 characters per line
- `snake_case` for variables/functions, `CamelCase` for classes

### 22.2 Docstrings

```python
def multiply(a, b):
    """Returns the product of a and b.

    Args:
        a (int): first number
        b (int): second number

    Returns:
        int: product
    """
    return a * b
```

### 22.3 Typing (type hints)

```python
def add(a: int, b: int) -> int:
    return a + b
```

```bash
pip install mypy
mypy my_script.py
```

---

## 23. Revision sheet

### 23.1 Essential commands

| Command | Purpose |
|----------|---------|
| `python script.py` | Run a script |
| `python -m venv env` | Create a virtual environment |
| `pip install package` | Install a package |
| `pip freeze > requirements.txt` | Export the dependencies |
| `python -m unittest` | Run the tests |
| `pytest` | Run pytest |
| `coverage run -m pytest` | Measure coverage |

### 23.2 Frequent snippets

**Reading a file**

```python
with open("file.txt") as f:
    content = f.read()
```

**Looping over a dictionary**

```python
for key, value in my_dict.items():
    print(key, value)
```

**List comprehension**

```python
evens = [x for x in range(20) if x % 2 == 0]
```

**Raising an exception**

```python
raise ValueError("Error message")
```

### 23.3 Typical workflow

1. Create a folder and a virtual environment
2. Write the code in modules / packages
3. Add unit tests
4. Use `logging` rather than `print`
5. Type-check the code with `mypy`
6. Manage dependencies with `requirements.txt`
7. Version with Git

---

## 24. Conclusion

### 24.1 Recap

Congratulations. You have covered:

- The basics: variables, conditions, loops
- Data structures: lists, dicts, sets
- Functions, OOP, modules
- File input/output and JSON
- Tests, debugging, performance
- Concurrency, APIs, databases
- Packaging and best practices

### 24.2 Next steps

- Real projects: a game, a scraper, a Discord bot, a Flask API
- Specializations: data science, web, AI
- Contribute to open source
- Explore the official documentation: [docs.python.org](https://docs.python.org)

> A hero is not born, a hero is built, one line of code at a time.
