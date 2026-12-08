'use strict';

module.exports = {
  name: require('./package').name,

  options: {
    'ember-cli-babel': { enableTypeScriptTransform: true },
    babel: {
      plugins: [
        // Required by ember-concurrency v5 to compile `task(async () => {})`
        require.resolve('ember-concurrency/async-arrow-task-transform'),
      ],
    },
  },
};
