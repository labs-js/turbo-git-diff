#!/usr/bin/env node

module.exports = (args='') => {
    const execFile = require('child_process').execFile,
          path = require('path'),
          gitArgs = Array.isArray(args) ? args : args.trim().split(/\s+/).filter(Boolean),
          windows = process.platform === 'win32',
          command = windows ? 'git' : 'sh',
          prefix = windows ? ['diff', '--color'] : [path.join(__dirname, 'diff.sh')];

    execFile(command, prefix.concat(gitArgs),
        (error, stdout, stderr) => {
            console.log(`${stdout}`);
            console.log(`${stderr}`);
            if (error !== null) {
                console.log(`exec error: ${error}`);
            }
        });
};
