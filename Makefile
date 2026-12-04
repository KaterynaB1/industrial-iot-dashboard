.PHONY: help run check test build clean

help:
 @echo "Industrial IoT Dashboard"
 @echo "make help  - Show available commands"
 @echo "make run   - Start local web server"
 @echo "make check - Check JavaScript syntax"
 @echo "make test  - Run automated tests"
 @echo "make build - Prepare deployment files"
 @echo "make clean - Remove generated files"

run:
 python -m http.server 8000 --directory data

check:
 npm run check

test:
 npm test

build: check test
 if exist dist rmdir /s /q dist
 mkdir dist
 xcopy data dist /E /I /Y

clean:
 if exist dist rmdir /s /q dist
 