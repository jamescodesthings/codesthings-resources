.PHONY: linkedin github exports icons logo

linkedin:
	node scripts/linkedin-experience.js

github:
	/bin/cp profiles/github/README.md ../jamescodesthings/README.md
	git -C ../jamescodesthings diff --stat

exports:
	node scripts/exports.js

# Rebuild icons/dist from icons/svg
icons:
	node icons/build.js

# Rebuild logo/logo.ejs, logo/svg and logo/_dist from logo/src
logo:
	node logo/build.js
