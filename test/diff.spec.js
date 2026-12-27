'use strict';

// First specs for turbo-git-diff: the package ships a shell pipeline, so the
// meaningful assertions here are structural (index exports, diff.sh present).

var fs = require('fs');
var path = require('path');

var diff = require('../index.js');

describe('turbo-git-diff', function () {
    it('exports a function taking git args', function () {
        expect(typeof diff).toBe('function');
    });

    it('ships lib/diff.sh next to the module', function () {
        var stat = fs.statSync(path.join(__dirname, '..', 'lib', 'diff.sh'));

        expect(stat.isFile()).toBe(true);
    });

    it('passes each argument separately to the platform diff command', function () {
        var child = require('child_process');
        spyOn(child, 'execFile');

        diff(['--stat', '--', 'my file.txt']);

        var call = child.execFile.mostRecentCall.args;
        if (process.platform === 'win32') {
            expect(call[0]).toBe('git');
            expect(call[1]).toEqual(['diff', '--color', '--stat', '--', 'my file.txt']);
        } else {
            expect(call[0]).toBe('sh');
            expect(call[1]).toEqual([path.join(__dirname, '..', 'lib', 'diff.sh'), '--stat', '--', 'my file.txt']);
        }
    });
});
