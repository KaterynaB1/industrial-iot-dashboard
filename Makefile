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
 node -e "const fs=require('node:fs'); fs.rmSync('dist',{recursive:true,force:true}); fs.mkdirSync('dist',{recursive:true}); fs.cpSync('data','dist',{recursive:true});"

clean:
 node -e "require('node:fs').rmSync('dist',{recursive:true,force:true})"