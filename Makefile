.PHONY: linkedin github exports icons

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
