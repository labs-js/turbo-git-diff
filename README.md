[![Build Status](https://travis-ci.org/labs-js/turbo-git-diff.svg?)](https://travis-ci.org/labs-js/turbo-git-diff)
[![codecov](https://codecov.io/gh/labs-js/turbo-git-diff/branch/develop/graph/badge.svg)](https://codecov.io/gh/labs-js/turbo-git-diff)
[![npm](https://img.shields.io/npm/v/turbo-git-diff.svg?style=flat)](https://www.npmjs.com/package/turbo-git-diff)
[![Turbo Commit](https://img.shields.io/badge/Turbo_Commit-on-3DD1F2.svg)](https://github.com/labs-js/turbo-git/blob/master/CONVENTION.md)
[![bitHound](https://www.bithound.io/github/labs-js/turbo-git-diff/badges/score.svg)](https://www.bithound.io/github/labs-js/turbo-git-diff)
[![Code Climate](https://codeclimate.com/github/labs-js/turbo-git-diff/badges/gpa.svg)](https://codeclimate.com/github/labs-js/turbo-git-diff)

# turbo-git-diff

New improved diff for git. This project is just a wrapper for use [diff-so-fancy](https://github.com/so-fancy/diff-so-fancy) project on [Turbo Git](https://github.com/labs-js/turbo-git).

<h2 align="center">Preview</h2>
<p align="center">
    <img alt="diff-screenshot" src="https://raw.githubusercontent.com/labs-js/turbo-git-diff/master/screenshots/1.png" width="600">
</p>

## Install
```
npm install --save turbo-git-diff
```

## how to use it:

```javascript
require('turbo-git-diff')(gitArgs)
```

Pass an array of arguments to keep paths with spaces intact, for example
`require('turbo-git-diff')(['--stat', '--', 'my file.txt'])`.
On Windows the wrapper calls Git directly, so it also works in PowerShell
and Command Prompt without `sh` on the PATH.
