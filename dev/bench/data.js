window.BENCHMARK_DATA = {
  "lastUpdate": 1798837673142,
  "repoUrl": "https://github.com/tolkonepiu/zdotdir",
  "entries": {
    "macOS": [
      {
        "commit": {
          "author": {
            "email": "popoffpavel@yandex.ru",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "committer": {
            "email": "popoffpavel@yandex.ru",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "distinct": true,
          "id": "926e5be05e9f4a2df5b26a8ec3084e4c2053a048",
          "message": "Added permissions for the GitHub Actions workflow in `zsh-benchmark.yml` to enable deployments and content updates",
          "timestamp": "2024-12-06T13:15:57+08:00",
          "tree_id": "5a08c0013f87ba9f19a39c1785e23e153642a9a3",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/926e5be05e9f4a2df5b26a8ec3084e4c2053a048"
        },
        "date": 1733462251971,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 31.92,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 32.034,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 0.057,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 0.105,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 28.661,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "tolkonepiu@users.noreply.github.com",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e10009ce0007abd9124ed0b2a92063b7bed32e35",
          "message": "Add antidote plugin manager and p10k instant prompt (#3)\n\n* Add antidote plugin manager and p10k instant prompt\n\n* Update GitHub Actions workflow for Zsh benchmark to ensure correct Zsh initialization\n\n* Replaced the separate command to start Zsh and print `$ZDOTDIR` with a single command `zsh -c \"echo $ZDOTDIR\"` for streamlined execution\n\n* Refactor zsh-benchmark scripts and add p10k configuration\n\n* Use an interactive login shell when initializing the Zsh environment\n\n* Update Zsh benchmark workflow to explicitly set shell in benchmark step\n\n* Update GitHub Actions workflow to enable posting comments on PRs",
          "timestamp": "2024-12-07T00:22:30+08:00",
          "tree_id": "3d5664e99efeafdcbe21c6dd88935cac2eef8ba0",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/e10009ce0007abd9124ed0b2a92063b7bed32e35"
        },
        "date": 1733502201228,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 13.054,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 88.089,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 4.496,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 0.958,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 42.11,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "popoffpavel@yandex.ru",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "committer": {
            "email": "popoffpavel@yandex.ru",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "distinct": true,
          "id": "c77866e1c3b9ae539305a5371ece9069d0bc2144",
          "message": "Refactor color settings in Powerlevel10k configuration",
          "timestamp": "2024-12-07T01:46:15+08:00",
          "tree_id": "6873fbf28b881d4911cff9b283e5b8cb5eff4fdc",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/c77866e1c3b9ae539305a5371ece9069d0bc2144"
        },
        "date": 1733507278171,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 12.452,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 86.28,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 4.505,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 1.02,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 39.044,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "popoffpavel@yandex.ru",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "committer": {
            "email": "popoffpavel@yandex.ru",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "distinct": true,
          "id": "0548b40af571dbc6ec9ca17565e730040c941fac",
          "message": "Update Zsh configuration and aliases for enhanced shell experience\n\n- Added new plugins in `.zsh_plugins.txt` to improve functionality:\n  - `djui/alias-tips` for displaying helpful tips for aliases.\n  - `sobolevn/wakatime-zsh-plugin` conditionally for macOS users to track coding activity.\n  - `zshzoo/macos` conditionally for macOS, enhancing utilities exclusive to the OS.\n\n- Created a new file `.zshrc.d/aliases.zsh` for defining common shell aliases:\n  - Added aliases for improved `vim`, `ls`, and `git` commands.\n  - Introduced aliases to correct common command typos (e.g., `quit='exit'`).\n  - Included aliases for simplified file and directory finding commands (`fd` and `ff`).",
          "timestamp": "2024-12-07T02:33:34+08:00",
          "tree_id": "72058962f9ea7cb3f56a3680beedc68778714aed",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/0548b40af571dbc6ec9ca17565e730040c941fac"
        },
        "date": 1733510130762,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 12.668,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 128.809,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 4.097,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 1.051,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 42.997,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "popoffpavel@yandex.ru",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "committer": {
            "email": "popoffpavel@yandex.ru",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "distinct": true,
          "id": "63f77e19e4df3d9d462aee2c950e916edae72c4f",
          "message": "Add is-wakatime-installed check, enhanced `brew.zsh` by adding the `brews` function",
          "timestamp": "2024-12-07T03:21:25+08:00",
          "tree_id": "cf266a3f844b0f36f13801ac2a11ec827a5eca6d",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/63f77e19e4df3d9d462aee2c950e916edae72c4f"
        },
        "date": 1733513036715,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 12.216,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 126.947,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 4.402,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 0.988,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 40.318,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "popoffpavel@yandex.ru",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "committer": {
            "email": "popoffpavel@yandex.ru",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "distinct": true,
          "id": "1bee20ade44556c4177971fcbefc469d0205dacf",
          "message": "Remove Wakatime installation check and update Wakatime plugin source",
          "timestamp": "2024-12-07T04:00:11+08:00",
          "tree_id": "9014246e031937a4b201953a94e19208bd4b6d05",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/1bee20ade44556c4177971fcbefc469d0205dacf"
        },
        "date": 1733515310949,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 12.853,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 129.279,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 4.021,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 1.044,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 42.574,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "popoffpavel@yandex.ru",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "committer": {
            "email": "popoffpavel@yandex.ru",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "distinct": true,
          "id": "a2fc131f660271dd7afba783db307d52977f6482",
          "message": "Update GitHub Actions workflow to include Ubuntu support for Zsh benchmarks",
          "timestamp": "2024-12-07T04:14:25+08:00",
          "tree_id": "6ba93afbfdc662249cdabf9d3c8b13295d3a3a3f",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/a2fc131f660271dd7afba783db307d52977f6482"
        },
        "date": 1733516226419,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 17.328,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 143.509,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 3.987,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 1.121,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 52.766,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "popoffpavel@yandex.ru",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "committer": {
            "email": "popoffpavel@yandex.ru",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "distinct": true,
          "id": "9c4773d7ec61f06658e0b27b12183d839d9d282e",
          "message": "Added environment variable `TERM: screen-256color` to ensure proper terminal emulation compatibility",
          "timestamp": "2024-12-07T04:29:42+08:00",
          "tree_id": "5fd6c226be64682721a23bd341a2ead5b68fed99",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/9c4773d7ec61f06658e0b27b12183d839d9d282e"
        },
        "date": 1733517144397,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 15.114,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 126.088,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 4.502,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 0.949,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 42.171,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "popoffpavel@yandex.ru",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "committer": {
            "email": "popoffpavel@yandex.ru",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "distinct": true,
          "id": "17ba8746dd6040b91487bc8ca26cec6e3111062a",
          "message": "Optimized Zsh plugin initialization by adding ez-compinit plugin",
          "timestamp": "2024-12-07T04:37:50+08:00",
          "tree_id": "535c78e5895794a1c9925e7a552fb3b960d3ca94",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/17ba8746dd6040b91487bc8ca26cec6e3111062a"
        },
        "date": 1733517596736,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 15.682,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 149.952,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 4.383,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 1.137,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 46.163,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "popoffpavel@yandex.ru",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "committer": {
            "email": "popoffpavel@yandex.ru",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "distinct": true,
          "id": "26bd5dddaae5b6461f5c4136d200b6fce7a36032",
          "message": "Removed Ubuntu benchmarking job from the Zsh benchmark workflow",
          "timestamp": "2024-12-07T06:31:38+08:00",
          "tree_id": "c82303a6cdd94ffd31ead137cfbf73d0eab0ff92",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/26bd5dddaae5b6461f5c4136d200b6fce7a36032"
        },
        "date": 1733524419232,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 22.473,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 147.109,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 3.525,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 1.112,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 42.401,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "popoffpavel@yandex.ru",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "committer": {
            "email": "popoffpavel@yandex.ru",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "distinct": true,
          "id": "db7834728a7b1c2e8ff5177705e66db2a332d90e",
          "message": "Update error status colors to use global `red` variable in `.p10k.zsh`",
          "timestamp": "2024-12-08T15:12:28+08:00",
          "tree_id": "a1e3aa65b675fac6d74942b6e6de1ef674187472",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/db7834728a7b1c2e8ff5177705e66db2a332d90e"
        },
        "date": 1733642057695,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 14.934,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 136.756,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 4.199,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 1.204,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 42.28,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "popoffpavel@yandex.ru",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "committer": {
            "email": "popoffpavel@yandex.ru",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "distinct": true,
          "id": "3508beb93a24ee30b2363e3df8397f94cd489cb1",
          "message": "Update .zsh_plugins.txt to add new zsh-plugins\n\n- Added `zsh-users/zsh-completions` to improve shell completions. This plugin is set with `kind:fpath` and a `path:src` to correctly locate and use completions scripts.\n- Introduced three plugins for enhancing ZSH functionality with fish-like features:\n  - `zdharma-continuum/fast-syntax-highlighting` for on-the-fly command syntax highlighting.\n  - `zsh-users/zsh-autosuggestions` to provide command suggestions based on command history.\n  - `zsh-users/zsh-history-substring-search` allows using Up/Down keys to search through the command history based on the substring entered.",
          "timestamp": "2024-12-08T15:33:47+08:00",
          "tree_id": "9fef8e96d55908a6317d34c5a99ea1b12722ff0b",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/3508beb93a24ee30b2363e3df8397f94cd489cb1"
        },
        "date": 1733643345149,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 15.578,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 193.165,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 18.267,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.805,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 56.11,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "popoffpavel@yandex.ru",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "committer": {
            "email": "popoffpavel@yandex.ru",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "distinct": true,
          "id": "46d75a432d25c89800f9ad0f20d853d29688ad8b",
          "message": "Add conditional loading logic for plugins in zsh configuration",
          "timestamp": "2024-12-08T18:38:17+08:00",
          "tree_id": "72d1c3a9d52387f73f3164aea3ae803431649ef1",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/46d75a432d25c89800f9ad0f20d853d29688ad8b"
        },
        "date": 1733654441677,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 14.761,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 176.884,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 12.402,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.17,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 52.777,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "popoffpavel@yandex.ru",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "committer": {
            "email": "popoffpavel@yandex.ru",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "distinct": true,
          "id": "c8b07f1caa13a34f4eb2228ae01aa859823b9e39",
          "message": "Add Renovate config",
          "timestamp": "2024-12-08T18:47:44+08:00",
          "tree_id": "ce16e66b2f97308361bc01c365794adf415855b4",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/c8b07f1caa13a34f4eb2228ae01aa859823b9e39"
        },
        "date": 1733654964195,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 14.864,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 186.396,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 12.508,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.139,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 55.795,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "popoffpavel@yandex.ru",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "committer": {
            "email": "popoffpavel@yandex.ru",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "distinct": true,
          "id": "563f1b65155cc2895eb96a4f942ed8be78e48eb3",
          "message": "Optimize Zsh benchmark workflow by ignoring irrelevant paths",
          "timestamp": "2024-12-08T18:50:52+08:00",
          "tree_id": "a3b2017923a47eec8cecee938f0602904cb41fdb",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/563f1b65155cc2895eb96a4f942ed8be78e48eb3"
        },
        "date": 1733655167444,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 18.705,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 178.946,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 18.105,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 4.979,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 52.39,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "tolkonepiu@users.noreply.github.com",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "04a4593e2a600591c0d2ca8fafbabf1243792234",
          "message": "Add editorconfig and GitHub Actions linters, update YAML linting rules (#6)\n\n* Add editorconfig and GitHub Actions linters, update YAML linting rules\n\n* Fix lint errors\n\n* Update GitHub Actions workflows and .zshrc indentation\n\n* Removed the `-ci` flag from `shfmt_flags`\n\n* Add shellcheck configuration for zsh\n\n* Removed the ShellCheck job from the GitHub Actions workflow",
          "timestamp": "2024-12-08T21:24:24+08:00",
          "tree_id": "adcf7f7487021f583a535a9ad21a1a8d37554652",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/04a4593e2a600591c0d2ca8fafbabf1243792234"
        },
        "date": 1733664341571,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 14.769,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 177.652,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 17.861,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.012,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 52.911,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "popoffpavel@yandex.ru",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "committer": {
            "email": "popoffpavel@yandex.ru",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "distinct": true,
          "id": "45e343c049f148367e044006d8cd9f9f88aa708d",
          "message": "Fix check for wakatime-cli existence in Zsh functions",
          "timestamp": "2024-12-08T21:27:52+08:00",
          "tree_id": "38119e891763ba824f0fd325ce92b10ad2d68451",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/45e343c049f148367e044006d8cd9f9f88aa708d"
        },
        "date": 1733664600399,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 15.807,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 184.209,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 19.215,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.213,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 53.336,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "popoffpavel@yandex.ru",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "committer": {
            "email": "popoffpavel@yandex.ru",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "distinct": true,
          "id": "9e93af199728b7c08c7a08bda72baa59ce6cdbc2",
          "message": "Added new zstyle configurations for the ez-compinit plugin in the .zstyles file.\n  - Specified 'compstyle' as 'zshzoo'.\n  - Enabled 'use-cache' with a value of 'yes'.",
          "timestamp": "2024-12-09T05:13:00+08:00",
          "tree_id": "b0769117ddb16a8d6e3a4a087e33595e00450e6d",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/9e93af199728b7c08c7a08bda72baa59ce6cdbc2"
        },
        "date": 1733692477745,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 12.667,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 162.297,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 15.01,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.163,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 52.584,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "popoffpavel@yandex.ru",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "committer": {
            "email": "popoffpavel@yandex.ru",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "distinct": true,
          "id": "446a0bc317c52f8d7a37a070a761522336fd52a1",
          "message": "Add ```tolkonepiu/catppuccin-powerlevel10k-themes``` themes",
          "timestamp": "2024-12-14T17:54:10+08:00",
          "tree_id": "a004b65990d6a3042c0cf73dbfef4ec925907576",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/446a0bc317c52f8d7a37a070a761522336fd52a1"
        },
        "date": 1734170128848,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 13.098,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 177.57,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 21.838,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.261,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 56.959,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "popoffpavel@yandex.ru",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "committer": {
            "email": "popoffpavel@yandex.ru",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "distinct": true,
          "id": "35cad7746df45d12a5c6d069c8bc995dff96f95a",
          "message": "Switch to rainbow theme",
          "timestamp": "2024-12-15T18:52:57+08:00",
          "tree_id": "79ee04372c627c717a659cf768e355be00a6a407",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/35cad7746df45d12a5c6d069c8bc995dff96f95a"
        },
        "date": 1734260060741,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 14.283,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 182.745,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 28.208,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.356,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 57.872,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "popoffpavel@yandex.ru",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "committer": {
            "email": "popoffpavel@yandex.ru",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "distinct": true,
          "id": "e3c7b4ee9081991eb7a0246de4d4a59f8888149a",
          "message": "Add zdotdir function",
          "timestamp": "2024-12-15T19:06:01+08:00",
          "tree_id": "c0559b683e1c57c20bf29c49106e62ba51386b3d",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/e3c7b4ee9081991eb7a0246de4d4a59f8888149a"
        },
        "date": 1734260843599,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 15.278,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 205.486,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 23.196,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.788,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 66.323,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "popoffpavel@yandex.ru",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "committer": {
            "email": "popoffpavel@yandex.ru",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "distinct": true,
          "id": "937b22180c2af34c6d2d4c08430b869f1eec8108",
          "message": "Add key bindings for history substring search in zsh",
          "timestamp": "2024-12-16T23:37:33+08:00",
          "tree_id": "333b4a3368eb204bf8b521cf3dc6ad9fdfe90118",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/937b22180c2af34c6d2d4c08430b869f1eec8108"
        },
        "date": 1734363547090,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 14.162,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 185.041,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 26.625,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.347,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 64.972,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "popoffpavel@yandex.ru",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "committer": {
            "email": "popoffpavel@yandex.ru",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "distinct": true,
          "id": "9415fade9ff92ec78d94589790c6da4a00288b72",
          "message": "- Added `ohmyzsh/ohmyzsh path:plugins/kubectl` under the Aliases section in `.zsh_plugins.txt`\n- The addition of this plugin will enhance command-line productivity by providing alias features for kubectl commands.\n\nAdd kubectl aliases from ohmyzsh",
          "timestamp": "2024-12-16T23:44:52+08:00",
          "tree_id": "d4250c7369b2bb50088884bdfb5260817e30ab2e",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/9415fade9ff92ec78d94589790c6da4a00288b72"
        },
        "date": 1734364012281,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 14.192,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 184.422,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 25.296,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.403,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 61.571,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "popoffpavel@yandex.ru",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "committer": {
            "email": "popoffpavel@yandex.ru",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "distinct": true,
          "id": "a885c812fbdc8cf84dbceb3459e270f267253490",
          "message": "Update zsh configuration for plugin extension and alias addition\n\n- Added the `autojump` plugin to `.zsh_plugins.txt` to enhance navigation capabilities in the shell environment by allowing quick directory jumping.\n- Introduced a new alias `pass` in `.zshrc.d/aliases.zsh`, mapped to `gopass`, which simplifies the command for accessing the password manager.",
          "timestamp": "2025-03-25T19:56:03+08:00",
          "tree_id": "cd418ea5dded70cd470238d54a8451d5d713fc16",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/a885c812fbdc8cf84dbceb3459e270f267253490"
        },
        "date": 1742903869138,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 13.926,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 186.966,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 27.64,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.3,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 73.753,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "popoffpavel@yandex.ru",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "committer": {
            "email": "popoffpavel@yandex.ru",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "distinct": true,
          "id": "0d387596b8fecb159c537af28eb3530fbf692daf",
          "message": "Optimize plugin loading and configuration management in Zsh setup\n\n- Defer loading for various plugins in `.zsh_plugins.txt` to improve shell start-up time. Added `kind:defer` to plugins like `djui/alias-tips`, `ohmyzsh/ohmyzsh` (for `kubectl` and `autojump`), `tolkonepiu/wakatime-zsh-plugin`, `zshzoo/macos`, `zdharma-continuum/fast-syntax-highlighting`, `zsh-users/zsh-autosuggestions`, and `zsh-users/zsh-history-substring-search`.\n- Introduced `ZSH_CONFIG_DIR` in `.zshrc` to centralize configuration management, allowing for custom configuration directories that default to `$ZDOTDIR` or `$HOME` if not set.\n- Updated configuration paths to use `ZSH_CONFIG_DIR` for sourcing `.zstyles`, `.zshrc.d` files, and `.p10k.zsh`, enhancing flexibility in config file locations.\n- Modified Antidote plugin manager initialization to lazy-load based on the timestamp of `.zsh_plugins.zsh` against `.zsh_plugins.txt`. This change ensures plugins are loaded only when necessary by checking if the configuration files are newer than the script generated by Antidote, thus reducing redundant loading and improving shell start-up performance.",
          "timestamp": "2025-03-31T04:49:43+08:00",
          "tree_id": "b5689f85149717dd777b2d2c5467615ff6f8da14",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/0d387596b8fecb159c537af28eb3530fbf692daf"
        },
        "date": 1743368003810,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 13.669,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 97.005,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 25.972,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.157,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 41.228,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "popoffpavel@yandex.ru",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "committer": {
            "email": "popoffpavel@yandex.ru",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "distinct": true,
          "id": "a632054b75fee8cc5f25c6c412e2857112c8f751",
          "message": "Add Antidote plugin sourcing to zdotdir function in zsh config",
          "timestamp": "2025-03-31T05:08:51+08:00",
          "tree_id": "93b3595f592f12650a68c2674b8ca9c94cea6472",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/a632054b75fee8cc5f25c6c412e2857112c8f751"
        },
        "date": 1743369025562,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 13.818,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 99.056,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 25.405,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.151,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 40.977,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "me@popov.wtf",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "committer": {
            "email": "me@popov.wtf",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "distinct": true,
          "id": "be0b874da9b30c30aa20cc3fc77b1f93b7493c65",
          "message": "Add ANTIDOTE_* variables for Antidote",
          "timestamp": "2025-04-08T14:00:49+07:00",
          "tree_id": "7a4dcde347c9b482ca0a305efe29c06d4bafbdcf",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/be0b874da9b30c30aa20cc3fc77b1f93b7493c65"
        },
        "date": 1744095734064,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 13.811,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 96.027,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 27.878,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.227,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 40.409,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "me@popov.wtf",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "committer": {
            "email": "me@popov.wtf",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "distinct": true,
          "id": "938e9939618c75fc0c3eae41d4d319933f4a7f53",
          "message": "Move envs from ```.zshrc``` to ```.zshenv```",
          "timestamp": "2025-04-09T13:58:36+07:00",
          "tree_id": "1e4e0fbd7935c5274a1d743c52ace1d4430f55a8",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/938e9939618c75fc0c3eae41d4d319933f4a7f53"
        },
        "date": 1744182013073,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 16.931,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 126.712,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 27.124,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 6.48,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 54.19,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "me@popov.wtf",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "committer": {
            "email": "me@popov.wtf",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "distinct": true,
          "id": "c0401c8c491f1fe6b788d83f312bd2f28f0e501e",
          "message": "Add SKIP_UPDATE parameters in zdotdir function",
          "timestamp": "2025-04-09T14:00:43+07:00",
          "tree_id": "212ccc41c9349aecf65fe573c131b94fa72d64ca",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/c0401c8c491f1fe6b788d83f312bd2f28f0e501e"
        },
        "date": 1744182134124,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 13.649,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 93.993,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 28.436,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.206,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 40.746,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "me@popov.wtf",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "committer": {
            "email": "me@popov.wtf",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "distinct": true,
          "id": "75a035d8787e5cce84627d1dc215c3c4d0267bb4",
          "message": "Add aliases from omz plugins",
          "timestamp": "2025-04-10T14:05:09+07:00",
          "tree_id": "9736ceada87dd75ddd2c96a5efdf9ef380447361",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/75a035d8787e5cce84627d1dc215c3c4d0267bb4"
        },
        "date": 1744268796851,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 13.412,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 72.671,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 27.488,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.081,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 21.74,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "me@popov.wtf",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "committer": {
            "email": "me@popov.wtf",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "distinct": true,
          "id": "b68298eb49db92b967244bc5fe0824762eec3d39",
          "message": "Disable defer loading for git, kubectl and brew",
          "timestamp": "2025-04-10T14:12:20+07:00",
          "tree_id": "f276e8a48814a54ebf77d9bb1685bc8e0d1418c2",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/b68298eb49db92b967244bc5fe0824762eec3d39"
        },
        "date": 1744269233449,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 13.46,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 85.492,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 29.572,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.36,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 32.579,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "me@popov.wtf",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "committer": {
            "email": "me@popov.wtf",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "distinct": true,
          "id": "76055feebad6a184f72f192fa0f8ba75fe946074",
          "message": "Fix antidote lazy loading in Nix enviroment",
          "timestamp": "2025-04-10T15:12:07+07:00",
          "tree_id": "af24574a60ee7141e5073bd76adb7f30167669b2",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/76055feebad6a184f72f192fa0f8ba75fe946074"
        },
        "date": 1744272842653,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 15.232,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 359.516,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 26.103,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.258,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 360.199,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "me@popov.wtf",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "committer": {
            "email": "me@popov.wtf",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "distinct": true,
          "id": "f17d83ca9164d1f17589c57c8c35e0e704acef39",
          "message": "Fix ANTIDOTE_BUNDLE_CACHE env",
          "timestamp": "2025-04-10T15:16:14+07:00",
          "tree_id": "e4f89598fb9c778278c1e75f0e7546007eaedf38",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/f17d83ca9164d1f17589c57c8c35e0e704acef39"
        },
        "date": 1744273066211,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 16.08,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 439.4,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 29.438,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.712,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 435.278,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "me@popov.wtf",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "committer": {
            "email": "me@popov.wtf",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "distinct": true,
          "id": "a67aaa9b27e74281d35c70630f9e62599cfc4c1c",
          "message": "Change antidote bundle cache file location",
          "timestamp": "2025-04-10T15:21:47+07:00",
          "tree_id": "66cf161e97e25c32251050493cfc17f20778124f",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/a67aaa9b27e74281d35c70630f9e62599cfc4c1c"
        },
        "date": 1744273411909,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 14.16,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 382.689,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 30.697,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.565,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 361.623,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "me@popov.wtf",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "committer": {
            "email": "me@popov.wtf",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "distinct": true,
          "id": "58da442844edf0b313c02baa4b12b7ba85b9d39a",
          "message": "Doc spell fixes",
          "timestamp": "2025-04-10T15:41:02+07:00",
          "tree_id": "472bccd31b96dcd1ec9c5b77e5894a5d53ba3832",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/58da442844edf0b313c02baa4b12b7ba85b9d39a"
        },
        "date": 1744274785885,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 14.524,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 399.762,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 29.052,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.675,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 415.84,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "me@popov.wtf",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "committer": {
            "email": "me@popov.wtf",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "distinct": true,
          "id": "38e34cdf7161a60e8b48752eb0656a54c4206c00",
          "message": "Add omz aliases plugin",
          "timestamp": "2025-04-10T15:56:04+07:00",
          "tree_id": "d033c3ec84ff2ed1a373774c1bf6eeb847501946",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/38e34cdf7161a60e8b48752eb0656a54c4206c00"
        },
        "date": 1744275453077,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 15.554,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 384.892,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 26.829,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.707,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 405.142,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "me@popov.wtf",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "committer": {
            "email": "me@popov.wtf",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "distinct": true,
          "id": "6a3d3ca452ebabf6c13357cec16e02bb40e6ad10",
          "message": "Revert antidote loading logic",
          "timestamp": "2025-04-10T21:33:52+07:00",
          "tree_id": "8233fb32ec5b1d985cf03f6555a554a73d128765",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/6a3d3ca452ebabf6c13357cec16e02bb40e6ad10"
        },
        "date": 1744295715174,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 13.638,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 84.869,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 27.72,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.279,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 32.916,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "me@popov.wtf",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "committer": {
            "email": "me@popov.wtf",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "distinct": true,
          "id": "4334ee1f25f1fff8487051699bcccc1216c6e273",
          "message": "Switch to zstyle theme configuration",
          "timestamp": "2025-05-06T10:13:01+08:00",
          "tree_id": "03c383399f230983a29a04934072366848b35e43",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/4334ee1f25f1fff8487051699bcccc1216c6e273"
        },
        "date": 1746497681152,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 13.042,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 83.572,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 22.372,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.18,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 31.967,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "me@popov.wtf",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "committer": {
            "email": "me@popov.wtf",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "distinct": true,
          "id": "465718807a09dfe83593d023dc4dd2728ce60dee",
          "message": "Add conditional cd alias for zoxide and zoxide zsh integration",
          "timestamp": "2025-06-11T16:26:42+08:00",
          "tree_id": "e390411d89f00a31c4283e693ed8c83f300a27fd",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/465718807a09dfe83593d023dc4dd2728ce60dee"
        },
        "date": 1749630557295,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 13.055,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 83.682,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 17.994,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.349,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 37.115,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "me@popov.wtf",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "committer": {
            "email": "me@popov.wtf",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "distinct": true,
          "id": "96d186f64bd18f2b9da08d058558169227e6e671",
          "message": "Improve find aliases with fd utility integration",
          "timestamp": "2025-06-11T16:37:12+08:00",
          "tree_id": "d9f2b3cad746647edad421de8fb5d91836b008dd",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/96d186f64bd18f2b9da08d058558169227e6e671"
        },
        "date": 1749631102868,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 12.687,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 88.243,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 19.28,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.452,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 33.99,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "me@popov.wtf",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "committer": {
            "email": "me@popov.wtf",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "distinct": true,
          "id": "8d719128fe2fd1ab746d235208f8e846c535374e",
          "message": "Fix condition for fd",
          "timestamp": "2025-06-11T16:44:32+08:00",
          "tree_id": "107aa9c68a29b9ef5c67eec498ee18b8080dc9fd",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/8d719128fe2fd1ab746d235208f8e846c535374e"
        },
        "date": 1749631552029,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 13.083,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 86.485,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 23.039,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.298,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 35.746,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "me@popov.wtf",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "committer": {
            "email": "me@popov.wtf",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "distinct": true,
          "id": "5d9cea98f8d85dbb1f4f3a159902bc9e3e3adaf9",
          "message": "Fix naming for tools",
          "timestamp": "2025-06-11T19:16:31+08:00",
          "tree_id": "71b70aa022a75343ea7afc4fd0d38de9ddd280cf",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/5d9cea98f8d85dbb1f4f3a159902bc9e3e3adaf9"
        },
        "date": 1749640665537,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 12.392,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 79.295,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 22.8,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.462,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 37.362,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "me@popov.wtf",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "committer": {
            "email": "me@popov.wtf",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "distinct": true,
          "id": "b60de80d59e2f95dd07ba6c624125e1a80d2700f",
          "message": "Add bat alias",
          "timestamp": "2025-06-11T21:10:23+08:00",
          "tree_id": "55998c061230d84e2b3f306bdebe528f55e5153f",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/b60de80d59e2f95dd07ba6c624125e1a80d2700f"
        },
        "date": 1749647499088,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 13.852,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 97.959,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 18.339,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.447,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 34.598,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "me@popov.wtf",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "committer": {
            "email": "me@popov.wtf",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "distinct": true,
          "id": "b285e2d9eb5b38b90c57a3e2bb5a8060ce9030a5",
          "message": "Remove autojump integration, add aliases for eza",
          "timestamp": "2025-06-12T21:23:52+08:00",
          "tree_id": "446c34099b5c001a28304d4d4ce519a380f893a3",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/b285e2d9eb5b38b90c57a3e2bb5a8060ce9030a5"
        },
        "date": 1749734739554,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 14.45,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 99.774,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 17.051,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 6.343,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 42.48,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "me@popov.wtf",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "committer": {
            "email": "me@popov.wtf",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "distinct": true,
          "id": "167ca95e1d2821f27c6b428f88943bd4291bbf31",
          "message": "Use ZOXIDE_CMD_OVERRIDE instead of alias",
          "timestamp": "2025-06-13T00:04:52+08:00",
          "tree_id": "6ce4f232aaf05b17d2e8c951f2c49547be2e4f35",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/167ca95e1d2821f27c6b428f88943bd4291bbf31"
        },
        "date": 1749744371945,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 13.495,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 82.893,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 16.226,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.486,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 35.666,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "me@popov.wtf",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "committer": {
            "email": "me@popov.wtf",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "distinct": true,
          "id": "f8ac38d79fa5572a949c34dd36e7f6d49a6c24c8",
          "message": "Switch to zsh-users/zsh-syntax-highlighting",
          "timestamp": "2025-07-28T01:26:38+08:00",
          "tree_id": "a749ea56df634121dfa61fc357007f86a88d9f60",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/f8ac38d79fa5572a949c34dd36e7f6d49a6c24c8"
        },
        "date": 1753637285321,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 12.782,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 84.088,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 15.16,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 12.314,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 33.284,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "me@popov.wtf",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "committer": {
            "email": "me@popov.wtf",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "distinct": true,
          "id": "324fbd4da04e4ab9fc9aec81b784d0db470779d8",
          "message": "And return back to zdharma-continuum/fast-syntax-highlighting",
          "timestamp": "2025-07-28T01:32:34+08:00",
          "tree_id": "6ce4f232aaf05b17d2e8c951f2c49547be2e4f35",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/324fbd4da04e4ab9fc9aec81b784d0db470779d8"
        },
        "date": 1753637630117,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 12.801,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 81.095,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 22.468,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.146,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 32.909,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "me@popov.wtf",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "committer": {
            "email": "me@popov.wtf",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "distinct": true,
          "id": "8e1584c53d50df6c9125ac28fe1a3afa12f1f883",
          "message": "Add vscode-shell-integration zsh plugin",
          "timestamp": "2025-08-02T01:36:51+08:00",
          "tree_id": "7f15f5bfe0ccee783e54529c75f719e289e93d43",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/8e1584c53d50df6c9125ac28fe1a3afa12f1f883"
        },
        "date": 1754069913995,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 13.048,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 80.168,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 17.602,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.196,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 35.37,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "me@popov.wtf",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "committer": {
            "email": "me@popov.wtf",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "distinct": true,
          "id": "43a880b86d9e79727df0827be91e12701e6eabe3",
          "message": "Add tailscale ohmyzsh plugin",
          "timestamp": "2025-08-05T20:53:22+08:00",
          "tree_id": "141a812e0d044debb4b8b65712bbb85a2329b638",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/43a880b86d9e79727df0827be91e12701e6eabe3"
        },
        "date": 1754398484244,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 12.378,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 78.92,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 21.213,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.047,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 32.66,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "me@popov.wtf",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "committer": {
            "email": "me@popov.wtf",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "distinct": true,
          "id": "c1634f1cb781c154159bc862a5416eecdc23e292",
          "message": "Define ZSH_CACHE_DIR for caching completions and compatibility with oh-my-zsh plugins",
          "timestamp": "2025-08-05T21:19:16+08:00",
          "tree_id": "153cffaa980cf998a134ba9402229e0bc6d51092",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/c1634f1cb781c154159bc862a5416eecdc23e292"
        },
        "date": 1754400089874,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 12.282,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 78.554,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 21.88,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.4,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 32.905,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "me@popov.wtf",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "committer": {
            "email": "me@popov.wtf",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "distinct": true,
          "id": "6d24eb7c5483a369f299751daf4ab458e92035e3",
          "message": "Revert \"Add tailscale ohmyzsh plugin\"\n\nThis reverts commit 43a880b86d9e79727df0827be91e12701e6eabe3.",
          "timestamp": "2025-08-05T21:44:37+08:00",
          "tree_id": "7f15f5bfe0ccee783e54529c75f719e289e93d43",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/6d24eb7c5483a369f299751daf4ab458e92035e3"
        },
        "date": 1754401540861,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 12.564,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 77.961,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 15.445,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.566,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 32.915,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "me@popov.wtf",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "committer": {
            "email": "me@popov.wtf",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "distinct": true,
          "id": "472af88d238cbee3ae6787bfa3675f7af4b4f9bb",
          "message": "Switch from `command -v` to `$+commands`, remove `not-warp` condition, add `zoxide` initialization",
          "timestamp": "2025-08-05T22:10:41+08:00",
          "tree_id": "97585038df5a1a7bf1cac88c8f19a5e218e24be9",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/472af88d238cbee3ae6787bfa3675f7af4b4f9bb"
        },
        "date": 1754403197338,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 13.762,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 83.148,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 6.779,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 4.129,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 33.494,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "me@popov.wtf",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "committer": {
            "email": "me@popov.wtf",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "distinct": true,
          "id": "3544a1fd2fbedefb56c9b4b20d52399987a841fa",
          "message": "Remove dots",
          "timestamp": "2025-08-05T22:14:01+08:00",
          "tree_id": "6cdbe43cb4326db61bee7e24888d128ca38cf508",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/3544a1fd2fbedefb56c9b4b20d52399987a841fa"
        },
        "date": 1754403413737,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 12.061,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 75.245,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 18.657,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 4.956,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 32.797,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "me@popov.wtf",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "committer": {
            "email": "me@popov.wtf",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "distinct": true,
          "id": "43d3954dfde938399a83f0149d3aa7e12d87dc5b",
          "message": "feat: improve zsh configuration structure and aliases\n\n- Reorganize .zsh_plugins.txt with better categorization and comments\n- Add keybindings and history plugins from belak/zsh-utils\n- Add getantidote/use-omz for OMZ compatibility\n- Add tailscale plugin and improve defer loading\n- Fix aliases.zsh with consistent ldot alias for both eza/ls\n- Switch history-substring-search to vi-mode bindings (j/k)\n- Improve overall performance with proper defer attributes",
          "timestamp": "2025-08-06T01:13:30+08:00",
          "tree_id": "f8d88f0d964e6a9d57e1a7d6fb3353a43a1f00a3",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/43d3954dfde938399a83f0149d3aa7e12d87dc5b"
        },
        "date": 1754414154687,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 15.35,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 563.617,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 63.024,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.92,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 92.084,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "me@popov.wtf",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "committer": {
            "email": "me@popov.wtf",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "distinct": true,
          "id": "e89eff1bf67d7382fc53166d7c48fb7c40f33124",
          "message": "Remove belak/zsh-utils keybindings and history plugins",
          "timestamp": "2025-08-06T02:45:31+08:00",
          "tree_id": "0981672309ae2638c0af8e2dace03e34d98def6b",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/e89eff1bf67d7382fc53166d7c48fb7c40f33124"
        },
        "date": 1754419615827,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 12.802,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 467.299,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 47.325,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.328,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 71.98,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "me@popov.wtf",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "committer": {
            "email": "me@popov.wtf",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "distinct": true,
          "id": "57386c96adc13b70058ec19ff8211d4cddabfb01",
          "message": "Remove tailscale plugin",
          "timestamp": "2025-08-06T02:48:50+08:00",
          "tree_id": "99221e47417bd77486772dd78c9722dd55247c63",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/57386c96adc13b70058ec19ff8211d4cddabfb01"
        },
        "date": 1754419833683,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 13.73,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 471.137,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 56.129,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.502,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 73.35,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "me@popov.wtf",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "committer": {
            "email": "me@popov.wtf",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "distinct": true,
          "id": "02719d354c45aad2567e49e94ec8ae9f4fc417b4",
          "message": "Remove useomz plugin",
          "timestamp": "2025-08-06T02:51:25+08:00",
          "tree_id": "9399ecc12f7173ce7ebeca68a844fa032e1855bf",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/02719d354c45aad2567e49e94ec8ae9f4fc417b4"
        },
        "date": 1754419954473,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 12.8,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 72.605,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 20.602,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 6.271,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 26.553,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "me@popov.wtf",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "committer": {
            "email": "me@popov.wtf",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "distinct": true,
          "id": "ffdea9f594f60431c4195a0b5feba090ec138e3c",
          "message": "Revert \"feat: improve zsh configuration structure and aliases\"\n\nThis reverts commit 43d3954dfde938399a83f0149d3aa7e12d87dc5b.",
          "timestamp": "2025-08-06T03:07:30+08:00",
          "tree_id": "6cdbe43cb4326db61bee7e24888d128ca38cf508",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/ffdea9f594f60431c4195a0b5feba090ec138e3c"
        },
        "date": 1754420950078,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 15.405,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 103.484,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 16.755,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 6.084,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 42.455,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "me@popov.wtf",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "committer": {
            "email": "me@popov.wtf",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "distinct": true,
          "id": "915985b8ec65ac8ea6df3dedc9ee00961da5cbfd",
          "message": "Optimize plugin loading and improve aliases",
          "timestamp": "2025-08-06T03:17:17+08:00",
          "tree_id": "029c1c4177bca54968e1997ee010847465492884",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/915985b8ec65ac8ea6df3dedc9ee00961da5cbfd"
        },
        "date": 1754421511100,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 13.31,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 70.457,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 21.38,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.286,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 23.347,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "me@popov.wtf",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "committer": {
            "email": "me@popov.wtf",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "distinct": true,
          "id": "12aa47b5fb3e60d46b1df2dac2f3532b4665c20b",
          "message": "feat: disable paging for bat alias to preserve the default behavior",
          "timestamp": "2025-08-06T14:39:18+08:00",
          "tree_id": "228233b4c44cd3ee3e042e29dd498926ed06f766",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/12aa47b5fb3e60d46b1df2dac2f3532b4665c20b"
        },
        "date": 1754462431451,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 15.711,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 90.623,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 17.79,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.611,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 28.548,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "me@popov.wtf",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "committer": {
            "email": "me@popov.wtf",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "distinct": true,
          "id": "2c3af0cd56bd59d0b4118430b40f018d34c46e9a",
          "message": "chore: tweak Renovate config, CI linters, and zsh setup\n\n- Renovate: add helpers:pinGitHubActionDigests and remove customManagers\n- CI: switch reviewdog actions to fail_level=error and drop shfmt job\n- zsh: refine .zshrc comment, expand aliases, improve history-substring-search keybindings",
          "timestamp": "2025-08-09T12:56:08+08:00",
          "tree_id": "a39cbf6944502e7b50e8bcd8e09c469a81e5400e",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/2c3af0cd56bd59d0b4118430b40f018d34c46e9a"
        },
        "date": 1754715450933,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 12.981,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 72.011,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 15.71,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.038,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 23.861,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "me@popov.wtf",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "committer": {
            "email": "me@popov.wtf",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "distinct": true,
          "id": "9a4955bb76107562e90f34391caaf5530c37468a",
          "message": "fix(zsh): use  in bindkey loop to avoid 'no such keymap ''",
          "timestamp": "2025-08-09T13:35:33+08:00",
          "tree_id": "8251b15a5bbfe6bdbd20e910d68b53eef2aa1b02",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/9a4955bb76107562e90f34391caaf5530c37468a"
        },
        "date": 1754717799490,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 12.729,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 69.634,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 15.495,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.27,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 22.632,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "me@popov.wtf",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "committer": {
            "email": "me@popov.wtf",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "distinct": true,
          "id": "47f6fd113395dee8e6bed11e17eed1551673516e",
          "message": "Add Zsh history configuration\n\nIntroduce a dedicated Zsh history config that: enables extended_history, suppresses duplicates, trims blanks, appends history incrementally, and disables share_history/beeps. Also sets HISTFILE, HISTSIZE, and SAVEHIST to manage history storage.",
          "timestamp": "2025-08-09T13:44:51+08:00",
          "tree_id": "338fdd57a0593e33f2f4c78142e386b6abbf9d42",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/47f6fd113395dee8e6bed11e17eed1551673516e"
        },
        "date": 1754718366286,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 12.804,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 66.939,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 15.802,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.341,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 23.967,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "me@popov.wtf",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "committer": {
            "email": "me@popov.wtf",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "distinct": true,
          "id": "fdf485d5c7639e714da335c80a608bad32a1d4dd",
          "message": "Add LICENSE, add description",
          "timestamp": "2025-08-10T14:26:17+08:00",
          "tree_id": "50166c9655957415ca01a94a6176f3a0147741a2",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/fdf485d5c7639e714da335c80a608bad32a1d4dd"
        },
        "date": 1754807269969,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 12.088,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 65.294,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 15.364,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.045,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 22.522,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "me@popov.wtf",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "committer": {
            "email": "me@popov.wtf",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "distinct": true,
          "id": "0671ad4e9e74ed44e97ccddcc3be255a13b9149a",
          "message": "Move README to base path",
          "timestamp": "2025-08-10T14:27:49+08:00",
          "tree_id": "9a58440e8d2cbf9032e5fe1da79217ab3ab497af",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/0671ad4e9e74ed44e97ccddcc3be255a13b9149a"
        },
        "date": 1754807341754,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 12.901,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 69.352,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 21.689,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 4.98,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 22.542,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "me@popov.wtf",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "committer": {
            "email": "me@popov.wtf",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "distinct": true,
          "id": "f61148e5c95d190c82f014c7bddc03940c08d6b5",
          "message": "Add metrics badges",
          "timestamp": "2025-08-10T15:29:15+08:00",
          "tree_id": "85b50da37fc7c795ccf54197f2c48360966fec9d",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/f61148e5c95d190c82f014c7bddc03940c08d6b5"
        },
        "date": 1754811025210,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 12.629,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 69.169,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 22.028,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.033,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 22.73,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "me@popov.wtf",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "committer": {
            "email": "me@popov.wtf",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "distinct": true,
          "id": "d845c26caa4bf07de553ba4be268e1f174dae903",
          "message": "Update README",
          "timestamp": "2025-08-10T16:00:47+08:00",
          "tree_id": "dc94056439b4c3e78a509b017c66d1f90b2675df",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/d845c26caa4bf07de553ba4be268e1f174dae903"
        },
        "date": 1754812916564,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 12.455,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 67.72,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 20.545,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.17,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 22.717,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "me@popov.wtf",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "committer": {
            "email": "me@popov.wtf",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "distinct": true,
          "id": "fcbae44b3d7ed695903cfd88f6f6cd1557b5171c",
          "message": "Add editor plugin from `mattmc3/zsh_custom`",
          "timestamp": "2025-08-15T12:35:57+08:00",
          "tree_id": "2e8243c61397bc178b5dfca3a3563f35f56a6f3b",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/fcbae44b3d7ed695903cfd88f6f6cd1557b5171c"
        },
        "date": 1755232634151,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 17.466,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 94.556,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 43.724,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 6.103,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 37.322,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "me@popov.wtf",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "committer": {
            "email": "me@popov.wtf",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "distinct": true,
          "id": "1552e01be4e2eddf947f31c8eb5ab005b52bf56a",
          "message": "Revert \"Add editor plugin from `mattmc3/zsh_custom`\"\n\nThis reverts commit fcbae44b3d7ed695903cfd88f6f6cd1557b5171c.",
          "timestamp": "2025-08-15T12:42:17+08:00",
          "tree_id": "a7f06b280312117a133cf8f29e7bd0b2807f3b63",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/1552e01be4e2eddf947f31c8eb5ab005b52bf56a"
        },
        "date": 1755233008894,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 19.226,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 101.225,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 21.424,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 6.793,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 34.47,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "tolkonepiu@users.noreply.github.com",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "92ee0187dfc9b760032c2720385da1fe54ea4835",
          "message": "feat: add belak/zsh-utils editor plugin (#11)",
          "timestamp": "2025-08-15T13:12:36+08:00",
          "tree_id": "4fa554979bc4bb4202ce241736921ddbcb1160f2",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/92ee0187dfc9b760032c2720385da1fe54ea4835"
        },
        "date": 1755234826665,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 18.528,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 94.464,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 33.625,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.885,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 33.537,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "me@popov.wtf",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "committer": {
            "email": "me@popov.wtf",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "distinct": true,
          "id": "bede29c8cd8ce6f73b1dd8bac26c571113b173df",
          "message": "Return dir initialization in .zshenv",
          "timestamp": "2025-08-24T00:27:18+08:00",
          "tree_id": "3f3bff2c31e9a84e84e385e24d577b20c94eed8d",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/bede29c8cd8ce6f73b1dd8bac26c571113b173df"
        },
        "date": 1755966506198,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 16.48,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 86.629,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 25.381,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.814,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 29.05,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "me@popov.wtf",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "committer": {
            "email": "me@popov.wtf",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "distinct": true,
          "id": "008aaf8fb54e655bab97849d482f37d0071efb36",
          "message": "Fix with ZDOTDIR env",
          "timestamp": "2025-08-25T21:22:33+08:00",
          "tree_id": "92fb56fdeb60e627213239862a44ab5db0cb646a",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/008aaf8fb54e655bab97849d482f37d0071efb36"
        },
        "date": 1756128254721,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 20.061,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 103.481,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 26.126,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 6.49,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 37.529,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "me@popov.wtf",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "committer": {
            "email": "me@popov.wtf",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "distinct": true,
          "id": "60b41b2c13a1cf020faccc4fce9e45ab6396cc36",
          "message": "Enable log for `antidote update`",
          "timestamp": "2025-08-25T21:24:42+08:00",
          "tree_id": "4fc016ec918ae74c4a2a86fe821e55ebef8b351c",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/60b41b2c13a1cf020faccc4fce9e45ab6396cc36"
        },
        "date": 1756128369892,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 16.272,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 83.769,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 30.012,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.257,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 28.125,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "karleowne@gmail.com",
            "name": "Anatolii Karlov",
            "username": "karle0wne"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "77679d545a3cd64d596b6a0d21ab8554b2f52204",
          "message": "fix HISTFILE (#15)\n\n* fix HISTFILE, add installer\n\n* Updated the python alias\n\n* configures Antidote to cache clones\n\n* add bash <(curl\n\n* brew formulas pre install\n\n* Revert \"brew formulas pre install\"\n\nThis reverts commit 7abca7101b85df6f906a68778dc67771b8a85a08.\n\n* Revert \"add bash <(curl\"\n\nThis reverts commit a24fc51904e0c5ad206ee10b4119c4365f8af782.\n\n* Revert \"configures Antidote to cache clones\"\n\nThis reverts commit b66cd62ccb9574f6c2f18b376d40c590ffdeaed1.\n\n* Revert \"Updated the python alias\"\n\nThis reverts commit ea7160be9a5cbc353cbfa3e96e195cd0384ff0ba.\n\n* Revert \"fix HISTFILE, add installer\"\n\nThis reverts commit efc67bd6c47a0c44eeda96b1e5cf26f9051bfff7.\n\n* HISTFILE fix",
          "timestamp": "2025-11-07T19:25:23+08:00",
          "tree_id": "38d43f6a960b669ad8a4b4f85e0d7eb7386e20ad",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/77679d545a3cd64d596b6a0d21ab8554b2f52204"
        },
        "date": 1762514792490,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 18.873,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 101.352,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 31.293,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 6.506,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 34.189,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "me@popov.wtf",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "committer": {
            "email": "me@popov.wtf",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "distinct": true,
          "id": "e3c73814b8b2d099179234bfd88966081f40bc9c",
          "message": "feat: set Powerlevel10k instant prompt to quiet outside HOME directory",
          "timestamp": "2025-11-25T21:54:07+08:00",
          "tree_id": "4f944888590f7b80cb87471114acb78a5047f3a1",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/e3c73814b8b2d099179234bfd88966081f40bc9c"
        },
        "date": 1764078911819,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 18.738,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 92.541,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 33.107,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.689,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 32.932,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "me@popov.wtf",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "committer": {
            "email": "me@popov.wtf",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "distinct": true,
          "id": "dcc34ff226469f513a173b9ffa966eb7078a4898",
          "message": "feat: initialize direnv before Powerlevel10k instant prompt",
          "timestamp": "2025-11-25T22:21:22+08:00",
          "tree_id": "8274591f681608a540baf3c8378ccb5fda8cce19",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/dcc34ff226469f513a173b9ffa966eb7078a4898"
        },
        "date": 1764080558608,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 21.337,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 102.999,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 30.103,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 6.361,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 37.182,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "me@popov.wtf",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "committer": {
            "email": "me@popov.wtf",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "distinct": true,
          "id": "aa17dcb77752f63a165673a2bc62c0a2a9ddef46",
          "message": "fix: Remove XDG_PROJECTS_DIR from auto-create loop",
          "timestamp": "2026-01-26T00:37:53+08:00",
          "tree_id": "3d729b5be11df270885f239d0e718d221ec64fbe",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/aa17dcb77752f63a165673a2bc62c0a2a9ddef46"
        },
        "date": 1769359135658,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 19.181,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 85.296,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 25.024,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.788,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 31.294,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "me@popov.wtf",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "committer": {
            "email": "me@popov.wtf",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "distinct": true,
          "id": "40e938a722b6cbc905ad39cb8b547d29c71b2567",
          "message": "feat: add is-callable function and disable history-substring-search when atuin is available",
          "timestamp": "2026-02-23T13:11:39+08:00",
          "tree_id": "fb001354e4aebe405f3d20b5e5f6863f799c5891",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/40e938a722b6cbc905ad39cb8b547d29c71b2567"
        },
        "date": 1771823557641,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 18.531,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 81.536,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 26.593,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.426,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 30.209,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "tolkonepiu@users.noreply.github.com",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1fffd55c3a0789060711f0192540fe76a3ecea92",
          "message": "chore(renovate): update zsh plugin pin management (#23)",
          "timestamp": "2026-06-10T13:39:18+08:00",
          "tree_id": "6135e686669ece45c3b1bd131f4380a9646bfc63",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/1fffd55c3a0789060711f0192540fe76a3ecea92"
        },
        "date": 1781070015595,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 18.308,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 84.189,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 28.254,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.411,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 31.586,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7dc65687b95346c9e69fccea553ec0c15156c061",
          "message": "chore(deps): update ohmyzsh/ohmyzsh digest to c954bbb (#26)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-06-10T15:02:24Z",
          "tree_id": "9794c84237ca2d9152de1d3d7dae490773eaf035",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/7dc65687b95346c9e69fccea553ec0c15156c061"
        },
        "date": 1781103812485,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 19.743,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 88.859,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 29.411,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 6.1,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 32.327,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2bab5f31e99b875c48a4eb122c71d4c0e2058711",
          "message": "chore(deps): update zsh-users/zsh-completions digest to 3287c3d (#27)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-06-12T17:01:08Z",
          "tree_id": "7112287c070c6c95902d949af2185ef6302c1564",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/2bab5f31e99b875c48a4eb122c71d4c0e2058711"
        },
        "date": 1781283728566,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 20.777,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 90.219,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 27.398,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.653,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 35.459,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f415936acd5c8e5077e812abbcfe40e9e97e2784",
          "message": "chore(deps): update ohmyzsh/ohmyzsh digest to 5181447 (#28)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-06-13T00:42:50Z",
          "tree_id": "dcd49a7fece8b2be5d2b2d97eefeef13f36396e8",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/f415936acd5c8e5077e812abbcfe40e9e97e2784"
        },
        "date": 1781311434040,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 21.244,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 107.608,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 27.286,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 6.183,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 34.903,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "me@popov.wtf",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "committer": {
            "email": "me@popov.wtf",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "distinct": true,
          "id": "173f9bd145a2d146d1b3d8024f29264dd9525ed5",
          "message": "refactor(zsh): simplify zdotdir update logic",
          "timestamp": "2026-06-14T22:35:20+08:00",
          "tree_id": "f8999a5b96ac86a7c86e52d1fb97741718b21295",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/173f9bd145a2d146d1b3d8024f29264dd9525ed5"
        },
        "date": 1781447775735,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 20.092,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 85.386,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 29.644,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.599,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 29.863,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7df4cc99c38f4f35b919242c465420b4ef1c5709",
          "message": "chore(deps): update zsh-users/zsh-completions digest to 4b23ecd (#29)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-06-15T05:29:34Z",
          "tree_id": "f0fd0b6f02a6cb48f53795a90cb603a0ff936da1",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/7df4cc99c38f4f35b919242c465420b4ef1c5709"
        },
        "date": 1781501429318,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 21.24,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 85.789,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 28.935,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 6.849,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 28.955,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "db5ce44941b2e2dea1532fc6344cd990e7712f5c",
          "message": "chore(deps): update ohmyzsh/ohmyzsh digest to df34d2b (#30)",
          "timestamp": "2026-06-16T09:48:08+08:00",
          "tree_id": "2413bb400fefb4822cfac2a0b601812b24dcab4f",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/db5ce44941b2e2dea1532fc6344cd990e7712f5c"
        },
        "date": 1781574546831,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 18.635,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 81.461,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 30.896,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.763,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 30.669,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6095fb21cf1cdcf15372486f6397b25b384d9174",
          "message": "chore(deps): update romkatv/powerlevel10k digest to 9253fb1 (#31)",
          "timestamp": "2026-06-16T09:48:18+08:00",
          "tree_id": "09cc9f94a0bac01505d1de9905eb0bc58b63f518",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/6095fb21cf1cdcf15372486f6397b25b384d9174"
        },
        "date": 1781574555725,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 19.698,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 84.679,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 29.551,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.502,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 29.549,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5de7312d56e4459c7e0c0739d37b63b8efef42ff",
          "message": "chore(deps): update zsh-users/zsh-completions digest to 24e2284 (#33)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-06-20T06:08:01Z",
          "tree_id": "3b2c06877cc8dd99160f99c37229f5f5c4b60757",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/5de7312d56e4459c7e0c0739d37b63b8efef42ff"
        },
        "date": 1781935743304,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 20.061,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 92.696,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 28.659,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.517,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 30.009,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0233f92d7236520505a86cbc09910539ce744328",
          "message": "chore(deps): update tolkonepiu/catppuccin-powerlevel10k-themes digest to 6e72187 (#36)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-06-23T05:46:53Z",
          "tree_id": "51efbd086543585660022d312410cb380f61f052",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/0233f92d7236520505a86cbc09910539ce744328"
        },
        "date": 1782193671973,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 18.102,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 80.375,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 27.925,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.316,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 31.082,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "48719496b7bac8fc0a310e3f96ac8ac4450f792c",
          "message": "chore(deps): update ohmyzsh/ohmyzsh digest to ff1df9a (#37)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-06-25T13:44:35Z",
          "tree_id": "f555184f4c0441b7dbdaecf88bfbd12288544c96",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/48719496b7bac8fc0a310e3f96ac8ac4450f792c"
        },
        "date": 1782395148315,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 25.06,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 134.961,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 36.387,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 7.365,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 40.838,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "cab515a027950c22e77a7eb2922ffa4ac25093b7",
          "message": "chore(deps): update zsh-users/zsh-completions digest to 03bae0b (#38)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-06-26T11:48:09Z",
          "tree_id": "18b6dc13fefc6a4795ee3be1c7e30ccbd973fca4",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/cab515a027950c22e77a7eb2922ffa4ac25093b7"
        },
        "date": 1782474565987,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 29.911,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 136.636,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 33.64,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 6.752,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 48.885,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5d6974fec630b57cfe25323a2c44c899440f44f4",
          "message": "chore(deps): update ohmyzsh/ohmyzsh digest to d2379b2 (#39)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-06-26T22:46:00Z",
          "tree_id": "0a55fa0754f6f7a0dd25a35304197681c22269bd",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/5d6974fec630b57cfe25323a2c44c899440f44f4"
        },
        "date": 1782514022324,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 23.702,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 94.706,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 30.021,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 6.431,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 36.979,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2e494e54e6dd99e5e70d4817bbd98acc05b72953",
          "message": "chore(deps): update ohmyzsh/ohmyzsh digest to 6574980 (#40)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-06-29T13:08:50Z",
          "tree_id": "fd7958351c83c1f6da8aeeffb0bdaf2c8067c7b5",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/2e494e54e6dd99e5e70d4817bbd98acc05b72953"
        },
        "date": 1782738592916,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 20.39,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 86.515,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 25.9,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.649,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 33.971,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "94ad4be7f82313aaaf53de92daa3546afb47bb7f",
          "message": "chore(deps): update ohmyzsh/ohmyzsh digest to ff2f16e (#41)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-07-02T01:36:52Z",
          "tree_id": "3317acabda09fb27d43c7fd63ca346a43849166d",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/94ad4be7f82313aaaf53de92daa3546afb47bb7f"
        },
        "date": 1782956274346,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 21.609,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 111.35,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 29.187,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 6.162,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 36.236,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9e54be48de3367f423583f0b629f096c97cc65d4",
          "message": "chore(deps): update ohmyzsh/ohmyzsh digest to 19962ac (#42)",
          "timestamp": "2026-07-05T20:54:46+08:00",
          "tree_id": "5e6fb96d75b43e3ebaee63869ff6633e8821ed7d",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/9e54be48de3367f423583f0b629f096c97cc65d4"
        },
        "date": 1783256144655,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 19.722,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 85.856,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 29.821,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.411,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 34.476,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d249f1b06fa12c0c23dff92a1ebbd050233e0c84",
          "message": "chore(deps): update ohmyzsh/ohmyzsh digest to 51e98fa (#43)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-07-06T20:06:37Z",
          "tree_id": "5239406b2273b754328d282799a827ef924918eb",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/d249f1b06fa12c0c23dff92a1ebbd050233e0c84"
        },
        "date": 1783368463993,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 21.72,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 91.578,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 34.425,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 6.344,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 37.297,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "18917ad94e68bef9f66c5f410215d777a2d84dba",
          "message": "chore(deps): update ohmyzsh/ohmyzsh digest to 677a459 (#44)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-07-07T20:01:25Z",
          "tree_id": "f42e0c35610aa82ebc683a1dace128a68f05852f",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/18917ad94e68bef9f66c5f410215d777a2d84dba"
        },
        "date": 1783454545482,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 20.97,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 90.44,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 30.662,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.412,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 32.279,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "38ec4b1848aceae9cc6c3cfa8a87a6e47cf2fc07",
          "message": "chore(deps): update zsh-users/zsh-completions digest to f63d0e6 (#45)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-07-10T10:02:49Z",
          "tree_id": "93612eaf999df105c6269c3be1d05508b88f2c9b",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/38ec4b1848aceae9cc6c3cfa8a87a6e47cf2fc07"
        },
        "date": 1783677831047,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 20.326,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 89.878,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 25.918,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.621,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 32.74,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ce30dfeabeff405513b99f0945f898e84d818421",
          "message": "chore(deps): update zsh-users/zsh-completions digest to 9903bae (#46)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-07-12T06:51:11Z",
          "tree_id": "95b4eaa9605e932828377f1954b8bc9f40ab8d2b",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/ce30dfeabeff405513b99f0945f898e84d818421"
        },
        "date": 1783839127348,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 20.253,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 88.024,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 27.232,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.393,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 34.495,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "48ab0d92095879dda6bda6c68b851385e0e0b273",
          "message": "chore(deps): update ohmyzsh/ohmyzsh digest to 98fe9b8 (#49)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-07-21T02:29:08Z",
          "tree_id": "1bf25241c61c403f76284e763c2da669ba31801a",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/48ab0d92095879dda6bda6c68b851385e0e0b273"
        },
        "date": 1784601007151,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 19.344,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 87.157,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 30.956,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.823,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 31.692,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "dde96e9f125b575418e18c75b92581f33f990ebf",
          "message": "chore(deps): update ohmyzsh/ohmyzsh digest to 59a9740 (#51)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-07-22T01:37:16Z",
          "tree_id": "439672f3ae13f0df62e62a4dc3b12419c624321b",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/dde96e9f125b575418e18c75b92581f33f990ebf"
        },
        "date": 1784684291929,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 19.313,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 83.251,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 25.145,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.168,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 31.207,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1d77208a6172fbaf91dde2b4320f4979e31b96a1",
          "message": "chore(deps): update zsh-users/zsh-completions digest to d1740a3 (#52)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-07-22T13:33:54Z",
          "tree_id": "e549382e2066cf3bc9a403b872bd69a28d5401c5",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/1d77208a6172fbaf91dde2b4320f4979e31b96a1"
        },
        "date": 1784727312784,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 39.096,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 163.873,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 38.48,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 8.374,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 57.814,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2f03a0d8647f72c9893ea3afa2243c9cbfea05b3",
          "message": "chore(deps): update ohmyzsh/ohmyzsh digest to e1d1f0d (#53)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-07-22T21:57:04Z",
          "tree_id": "e72d5b6706cb5722977c5466d0097f28c20116f6",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/2f03a0d8647f72c9893ea3afa2243c9cbfea05b3"
        },
        "date": 1784757490975,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 21.265,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 89.903,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 27.177,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.892,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 33.168,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b7ee02c0aaa2e3240cb4eca18d16ea10fe57118c",
          "message": "chore(deps): update zsh-users/zsh-completions digest to 4f5416f (#54)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-07-23T05:02:36Z",
          "tree_id": "5a92df9f02d5c21c0a92e6292a784d6b58b2d5af",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/b7ee02c0aaa2e3240cb4eca18d16ea10fe57118c"
        },
        "date": 1784783018261,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 21.469,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 93.32,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 32.58,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.842,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 33.669,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "cf2ebed74de8427e1139251eb244d8aed8f061ca",
          "message": "chore(deps): update ohmyzsh/ohmyzsh digest to b37dd49 (#55)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-07-23T21:06:46Z",
          "tree_id": "1f4a2806224d3adc8e977635c75495a56de7ad91",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/cf2ebed74de8427e1139251eb244d8aed8f061ca"
        },
        "date": 1784840871152,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 21.467,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 102.594,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 33.099,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 6.282,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 33.002,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8746fb517f590c4e2c643310176cf88d42406931",
          "message": "chore(deps): update zsh-users/zsh-completions digest to bf2c539 (#56)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-07-27T10:36:45Z",
          "tree_id": "f85a32ae6a0d8053b4c6be359bb719e6db0397f2",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/8746fb517f590c4e2c643310176cf88d42406931"
        },
        "date": 1785148676574,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 22.916,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 101.948,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 29.426,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 6.115,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 38.962,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "46b625dac9f09bb1cbe2d5101b8f849d3ec91339",
          "message": "chore(deps): update ohmyzsh/ohmyzsh digest to d26b91b (#57)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-07-27T18:38:54Z",
          "tree_id": "d6a2856a83469738604af61f5775c7a04f26e9ff",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/46b625dac9f09bb1cbe2d5101b8f849d3ec91339"
        },
        "date": 1785177601270,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 21.819,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 101.599,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 27.118,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.816,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 37.885,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7bc930884296411c2e386e54f907c990ab54cd5d",
          "message": "chore(deps): update ohmyzsh/ohmyzsh digest to 7ea697f (#58)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-07-28T07:46:32Z",
          "tree_id": "aca4c6959cbcb5224b5c264f50a609b394afb7b4",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/7bc930884296411c2e386e54f907c990ab54cd5d"
        },
        "date": 1785224851862,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 19.132,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 84.831,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 28.725,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.487,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 30.965,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "769d38c8eea669985986e371e686c7ac89739e30",
          "message": "chore(deps): update zsh-users/zsh-completions digest to 6ea4709 (#59)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-07-29T09:14:30Z",
          "tree_id": "a482c4f94db5dcd8e9b56b795c03bc69d67c92e9",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/769d38c8eea669985986e371e686c7ac89739e30"
        },
        "date": 1785316531608,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 20.977,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 96.369,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 26.211,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.988,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 32.201,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "654c3cdaef9697f09b3cc7349b45bd6050e5931c",
          "message": "chore(deps): update ohmyzsh/ohmyzsh digest to c5ba74c (#60)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-07-30T23:06:16Z",
          "tree_id": "318d77e2415c78e4536b45542d53a92365160c22",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/654c3cdaef9697f09b3cc7349b45bd6050e5931c"
        },
        "date": 1785452843200,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 22.723,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 93.316,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 31.9,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.78,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 35.655,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "304723c907cebda169680980bb89bccc6dbb72c0",
          "message": "chore(deps): update ohmyzsh/ohmyzsh digest to 6adfef3 (#61)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-08-02T22:38:34Z",
          "tree_id": "10a86e2da48fda7d5dcb90c6a94b495b25433c8b",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/304723c907cebda169680980bb89bccc6dbb72c0"
        },
        "date": 1785710372555,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 21.218,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 90.324,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 30.181,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.597,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 30.489,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0d395be23902eb1d795a467eb349168f69cede24",
          "message": "chore(deps): update ohmyzsh/ohmyzsh digest to ad586ff (#62)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-08-03T17:57:11Z",
          "tree_id": "5c279c9bd990e2400b4200fa6aa0352f8e338ead",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/0d395be23902eb1d795a467eb349168f69cede24"
        },
        "date": 1785779899141,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 22.875,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 116.985,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 30.933,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 6.008,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 39.87,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "798d69fa178cb7b217f09579117de47f0f2c9f17",
          "message": "chore(deps): update ohmyzsh/ohmyzsh digest to 076d692 (#64)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-08-05T22:38:54Z",
          "tree_id": "d74bfcd4d8f8da707185f2688fe92a46b64a3a0b",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/798d69fa178cb7b217f09579117de47f0f2c9f17"
        },
        "date": 1785969591653,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 25.778,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 89.864,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 21.596,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.793,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 30.834,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "708b0ba91f6439a30b2144df0d54cfe82a4ab15e",
          "message": "chore(deps): update zsh-users/zsh-completions digest to 334c14d (#63)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-08-06T00:46:51Z",
          "tree_id": "276b97a43809eaeea6d9f795e89b3d0f8e926a5e",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/708b0ba91f6439a30b2144df0d54cfe82a4ab15e"
        },
        "date": 1785977270867,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 20.729,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 87.086,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 33.107,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.394,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 32.983,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "84c87ec349aeb5ec7abb8c9e658eb0bd6de49721",
          "message": "chore(deps): update ohmyzsh/ohmyzsh digest to 6f39351 (#67)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-08-07T17:44:25Z",
          "tree_id": "6752f2084a41c42987c95bec2b6168aced565844",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/84c87ec349aeb5ec7abb8c9e658eb0bd6de49721"
        },
        "date": 1786124730530,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 21.369,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 91.628,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 32.74,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.499,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 35.269,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b541542e9a26a3d8fa2981599ae0decd9bddae2c",
          "message": "chore(deps): update ohmyzsh/ohmyzsh digest to 99aaf58 (#68)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-08-09T00:48:50Z",
          "tree_id": "e7b270c87dea471392af8158c8a74a0710768778",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/b541542e9a26a3d8fa2981599ae0decd9bddae2c"
        },
        "date": 1786236590708,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 20.528,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 88.632,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 29.562,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.592,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 34.162,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "33c37736a96232f8089647ffc9154fb49cfa4fb3",
          "message": "chore(deps): update ohmyzsh/ohmyzsh digest to 97b27bb (#69)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-08-09T21:03:23Z",
          "tree_id": "26673f094a00254b51fa9d2f7c4187c976602e21",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/33c37736a96232f8089647ffc9154fb49cfa4fb3"
        },
        "date": 1786309463542,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 20.173,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 87.096,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 30.11,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.393,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 32.917,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "135eb345061e5b86a576016ce9af70bcdfc47e7a",
          "message": "chore(deps): update zsh-users/zsh-completions digest to e099c4a (#70)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-08-10T05:05:13Z",
          "tree_id": "cec471365614076c9067720789b0d46c9a98c675",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/135eb345061e5b86a576016ce9af70bcdfc47e7a"
        },
        "date": 1786338387227,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 24.134,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 128.61,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 30.645,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 6.34,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 37.041,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "060dcb70d015ab4a46d4f88b7eeb55a3e4da802c",
          "message": "chore(deps): update ohmyzsh/ohmyzsh digest to b54a719 (#71)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-08-12T05:06:51Z",
          "tree_id": "395ca4b955cacb17a44f4a115f60d1212faec72a",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/060dcb70d015ab4a46d4f88b7eeb55a3e4da802c"
        },
        "date": 1786511280393,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 26.127,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 112.285,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 35.829,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 6.127,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 39.512,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5ed4d1c5edad74bd2a54813281f4a6829e724b13",
          "message": "chore(deps): update zsh-users/zsh-completions digest to 2798b16 (#72)",
          "timestamp": "2026-08-14T13:07:05+08:00",
          "tree_id": "9ebd6ff0d57d0dcc96a89a1e8c6825518d3e3fcc",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/5ed4d1c5edad74bd2a54813281f4a6829e724b13"
        },
        "date": 1786684081264,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 20.311,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 86.714,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 25.154,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.725,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 30.546,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "115f3293b6c24fead087e0eb740be2226c89f4ab",
          "message": "chore(deps): update romkatv/powerlevel10k digest to 3308262 (#73)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-08-15T18:05:15Z",
          "tree_id": "801c7895102c10497644e81274f610603b41f6f4",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/115f3293b6c24fead087e0eb740be2226c89f4ab"
        },
        "date": 1786817171345,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 20.359,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 87.34,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 28.53,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.492,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 30.784,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6d7b0934eb8afe3253a7a512cb91180d21a67ba1",
          "message": "chore(deps): update ohmyzsh/ohmyzsh digest to 97e1105 (#74)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-08-16T21:48:51Z",
          "tree_id": "8f9a4ac50d36ea7c65c0391602957d3943b2b216",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/6d7b0934eb8afe3253a7a512cb91180d21a67ba1"
        },
        "date": 1786916990960,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 20.532,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 89.873,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 33.556,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.816,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 32.954,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "55384b170b657947342c34d2eb45441d918934a7",
          "message": "chore(deps): update zsh-users/zsh-completions digest to d1968bd (#75)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-08-17T05:44:14Z",
          "tree_id": "cacee4408ccb2623874b84de362aee5c16298352",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/55384b170b657947342c34d2eb45441d918934a7"
        },
        "date": 1786945525294,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 28.633,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 128.462,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 35.223,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 7.105,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 49.537,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "edf9330e199e97efd7950b797ba722d7cdae951d",
          "message": "chore(deps): update ohmyzsh/ohmyzsh digest to d42209f (#76)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-08-20T13:15:26Z",
          "tree_id": "ed4e2ad65074103da3cd45f998dbaada09ab3653",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/edf9330e199e97efd7950b797ba722d7cdae951d"
        },
        "date": 1787231792329,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 23.852,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 105.895,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 28.174,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 6.222,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 39.191,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "87279807e4e19ab61ee512022a49a2119792f625",
          "message": "chore(deps): update zsh-users/zsh-completions digest to 8cd3bd7 (#77)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-08-21T05:48:25Z",
          "tree_id": "efdc94790e9be6b2690a7ccf92c4ee388b4a7079",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/87279807e4e19ab61ee512022a49a2119792f625"
        },
        "date": 1787291365148,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 20.201,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 86.027,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 29.209,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.541,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 30.429,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "97f3de09f5b24fa0b197c3a3be3ff57fb0901950",
          "message": "chore(deps): update ohmyzsh/ohmyzsh digest to 830a5bc (#78)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-08-22T22:16:20Z",
          "tree_id": "3c2f452e28f59b5476f56470dbb88932eecd1349",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/97f3de09f5b24fa0b197c3a3be3ff57fb0901950"
        },
        "date": 1787437039301,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 22.03,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 90.146,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 30.28,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.627,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 30.948,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "214991c640368e56b2cb9462c6e544ffc7666461",
          "message": "chore(deps): update ohmyzsh/ohmyzsh digest to 146461f (#79)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-08-25T23:53:46Z",
          "tree_id": "1d2728dfa44bd96e6d9a2cf93ee7efcca5e4e2f5",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/214991c640368e56b2cb9462c6e544ffc7666461"
        },
        "date": 1787702086346,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 17.991,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 79.937,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 28.655,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.437,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 30.546,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "932127ff59c71b28b40f2c2ee270a40f0112dd93",
          "message": "chore(deps): update ohmyzsh/ohmyzsh digest to 4b65740 (#80)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-08-29T10:04:58Z",
          "tree_id": "7496f6bfd9c33ab7e379164e951406bec2084da2",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/932127ff59c71b28b40f2c2ee270a40f0112dd93"
        },
        "date": 1787997958811,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 18.832,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 87.238,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 22.679,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.755,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 31.472,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6facbddcc040e0f1f4587fd887d4ee67101df237",
          "message": "chore(deps): update ohmyzsh/ohmyzsh digest to a5ecff7 (#81)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-08-30T20:44:11Z",
          "tree_id": "da83cf581230c0c69ebc7b144f6f0c58c65cb9a5",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/6facbddcc040e0f1f4587fd887d4ee67101df237"
        },
        "date": 1788122716135,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 22.532,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 93.832,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 28.08,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.949,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 35.793,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a679867edc4a053c358bcf2baceead4f7d70606b",
          "message": "chore(deps): update zdharma-continuum/fast-syntax-highlighting digest to 4672ad5 (#82)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-08-31T18:07:55Z",
          "tree_id": "b7173c5b6b7b01d1cf33cc6e1a84d607b980272f",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/a679867edc4a053c358bcf2baceead4f7d70606b"
        },
        "date": 1788199741866,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 23.193,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 94.681,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 29.237,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.831,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 40.989,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7041114b04d13787b354e0f9316c39b84edc6a76",
          "message": "chore(deps): update ohmyzsh/ohmyzsh digest to 9112b53 (#83)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-01T16:56:38Z",
          "tree_id": "0e67e236ad537a34238b934507a26c6a0f3cb70a",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/7041114b04d13787b354e0f9316c39b84edc6a76"
        },
        "date": 1788281875941,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 24.136,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 104.114,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 34.92,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 7.192,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 40.063,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c1569e7ce1f8110bca81ddab663c2a03c945d021",
          "message": "chore(deps): update ohmyzsh/ohmyzsh digest to 3f84a2a (#84)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-04T19:07:50Z",
          "tree_id": "1fc2fe2ab1b34e162792a7598d644146e3e8be7a",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/c1569e7ce1f8110bca81ddab663c2a03c945d021"
        },
        "date": 1788548932214,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 18.98,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 88.682,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 33.456,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.69,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 34.353,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b27e7a83b90d959cbc980defef4651e1de26b82f",
          "message": "chore(deps): update ohmyzsh/ohmyzsh digest to 421d957 (#85)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-05T04:24:35Z",
          "tree_id": "6fdc13d5374b24f216db986c4132dcc18508d9dd",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/b27e7a83b90d959cbc980defef4651e1de26b82f"
        },
        "date": 1788582343761,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 20.888,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 89.703,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 26.379,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.869,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 34.36,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7a9111e88bbad8b2dfffaa488a593300536629c8",
          "message": "chore(deps): update zsh-users/zsh-completions digest to de02bb8 (#87)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-06T05:08:53Z",
          "tree_id": "249b8640dc6a9e98960e216c679efcaece09f136",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/7a9111e88bbad8b2dfffaa488a593300536629c8"
        },
        "date": 1788671396825,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 19.123,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 81.655,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 28.767,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.545,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 31.166,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0b9c2eecc847d292f31fdff8b185c37c2c58804e",
          "message": "chore(deps): update ohmyzsh/ohmyzsh digest to 8a5b393 (#86)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-06T08:51:39Z",
          "tree_id": "0bbecf1cc8a87f47c4a54ebe4c4fac07326de8d3",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/0b9c2eecc847d292f31fdff8b185c37c2c58804e"
        },
        "date": 1788684768579,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 22.692,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 114.337,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 33.753,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 6.288,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 40.625,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "01bc3870218a50982547800d2e1a0dad183a0223",
          "message": "chore(deps): update ohmyzsh/ohmyzsh digest to 0b235c5 (#88)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-07T01:07:45Z",
          "tree_id": "d4fd76adfde8c8b22a9eddd7c70a75d950bd7f27",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/01bc3870218a50982547800d2e1a0dad183a0223"
        },
        "date": 1788743330930,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 20.381,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 88.004,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 29.551,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.894,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 40.059,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c8c9457dbee1727dab47a906d042accffedcc3af",
          "message": "chore(deps): update romkatv/powerlevel10k digest to d05a1b0 (#90)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-07T04:46:51Z",
          "tree_id": "9082d966774edb4eb971428f333697bf51a13b75",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/c8c9457dbee1727dab47a906d042accffedcc3af"
        },
        "date": 1788756481547,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 22.031,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 101.547,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 31.763,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 6.027,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 39.54,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "20c013b47dc8127d9c94ca2b3f77929d55f65ab4",
          "message": "chore(deps): update ohmyzsh/ohmyzsh digest to 8d10cc9 (#91)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-08T03:56:05Z",
          "tree_id": "a587704dfb0ed736a4e266a73a94843d351e69e9",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/20c013b47dc8127d9c94ca2b3f77929d55f65ab4"
        },
        "date": 1788839832687,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 24.612,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 98.005,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 33.467,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 6.056,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 33.727,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a2efe4afb7ed4ee4d216d60592f528fa49b2ecc8",
          "message": "chore(deps): update ohmyzsh/ohmyzsh digest to 6aa1669 (#92)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-08T16:43:22Z",
          "tree_id": "f433f296e70d94b8a4f7e153c6bcf49b8a12ef93",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/a2efe4afb7ed4ee4d216d60592f528fa49b2ecc8"
        },
        "date": 1788885866889,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 21.057,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 90.44,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 27.802,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.78,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 34.886,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3ddc169acea9d236d1d148fb534d608f8641ff62",
          "message": "chore(deps): update ohmyzsh/ohmyzsh digest to 129de5a (#93)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-09T05:12:11Z",
          "tree_id": "064153268e7fe4caeb16d8c4667c1fcb425edb32",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/3ddc169acea9d236d1d148fb534d608f8641ff62"
        },
        "date": 1788930797973,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 21.709,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 89.977,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 28.055,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.951,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 34.534,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "dec62547e9465ad5679e0ea2aa2740ee6ae5287b",
          "message": "chore(deps): update ohmyzsh/ohmyzsh digest to cd320b5 (#94)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-10T06:11:44Z",
          "tree_id": "1a9232c125a071e1c428b4458a1d1c831717073c",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/dec62547e9465ad5679e0ea2aa2740ee6ae5287b"
        },
        "date": 1789020776595,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 23.608,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 117.659,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 33.524,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 6.563,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 42.611,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "35694eccdc8f0e12051984c97612ba81d249cd2e",
          "message": "chore(deps): update ohmyzsh/ohmyzsh digest to c6e66ed (#96)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-11T01:03:14Z",
          "tree_id": "43c7c65304033eed44a60c0647410a4215183573",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/35694eccdc8f0e12051984c97612ba81d249cd2e"
        },
        "date": 1789088660852,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 21.038,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 91.067,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 33.184,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 6.457,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 34.129,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ea23729f1b6285dd3b4e6dbe1abf187a40a2efac",
          "message": "chore(deps): update ohmyzsh/ohmyzsh digest to be8da5c (#97)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-12T00:54:05Z",
          "tree_id": "87c6fb4e82939d1ca3e9c55acb49d70f752151a6",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/ea23729f1b6285dd3b4e6dbe1abf187a40a2efac"
        },
        "date": 1789174518009,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 25.155,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 115.99,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 36.421,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 6.941,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 44.644,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5ca0ec02866a3f188ef18a0e3bd7e4ef4caf0ab4",
          "message": "chore(deps): update ohmyzsh/ohmyzsh digest to 2b48fa4 (#100)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-14T02:24:15Z",
          "tree_id": "060fefaae55970145c8480d9f6df1b8d690fbc3e",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/5ca0ec02866a3f188ef18a0e3bd7e4ef4caf0ab4"
        },
        "date": 1789352720027,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 22.272,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 91.154,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 32.013,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 6.08,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 31.287,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8d0845f5dde2c77b28b132d6cdd4e39997e42973",
          "message": "chore(deps): update ohmyzsh/ohmyzsh digest to fcf9659 (#101)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-14T21:58:59Z",
          "tree_id": "40496ad651073150925db8ca62641b37911e5bd6",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/8d0845f5dde2c77b28b132d6cdd4e39997e42973"
        },
        "date": 1789423215563,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 27.155,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 131.843,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 34.433,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 6.714,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 44.528,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9f128f0b566d48ce22a70eeaf3f8811c21534c26",
          "message": "chore(deps): update ohmyzsh/ohmyzsh digest to 6cd3a0b (#103)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-16T04:26:13Z",
          "tree_id": "2acb069b162f129c8e21646b4f538fedad72e432",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/9f128f0b566d48ce22a70eeaf3f8811c21534c26"
        },
        "date": 1789532833737,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 18.961,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 84.919,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 26.251,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.312,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 31.002,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "48784de503166b0ff0384aaff2be5ccd98252b9a",
          "message": "chore(deps): update ohmyzsh/ohmyzsh digest to 0ee67f0 (#104)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-16T19:28:48Z",
          "tree_id": "1f38d09e7aa08b1605c95e1427cc1fe35c4ac534",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/48784de503166b0ff0384aaff2be5ccd98252b9a"
        },
        "date": 1789586996813,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 20.361,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 87.291,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 30.715,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.572,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 30.66,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b25067ea9bc83136e589f1539abb530226df913b",
          "message": "chore(deps): update zsh-users/zsh-history-substring-search digest to 349f731 (#105)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-17T23:04:49Z",
          "tree_id": "3808129111fb8e46c47de17e29ad067a335fd805",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/b25067ea9bc83136e589f1539abb530226df913b"
        },
        "date": 1789686361250,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 26.522,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 121.382,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 32.345,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 6.413,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 45.972,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a1de13acdd7570dc12d6286f4bb0aabec1c2e27e",
          "message": "chore(deps): update ohmyzsh/ohmyzsh digest to e785204 (#106)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-19T01:52:26Z",
          "tree_id": "6c8c35f80930f8de9cb1f273db327509c8f6c0b4",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/a1de13acdd7570dc12d6286f4bb0aabec1c2e27e"
        },
        "date": 1789782813555,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 20.136,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 87.305,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 31.62,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.567,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 32.906,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b41e8d5db4eb716afc3311835c56c2ec4e21d1fe",
          "message": "chore(deps): update ohmyzsh/ohmyzsh digest to 157eb03 (#110)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-19T16:30:03Z",
          "tree_id": "b783ecd02ce4adb00593e0875be379927408c31e",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/b41e8d5db4eb716afc3311835c56c2ec4e21d1fe"
        },
        "date": 1789835468389,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 20.142,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 90.956,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 30.744,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.471,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 31.316,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "bd7a5c5b7d3c07dcce42d9adf85807958f9da826",
          "message": "chore(deps): update zsh-users/zsh-history-substring-search digest to a0bdb0d (#109)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-20T05:32:20Z",
          "tree_id": "78ccefeb15db7bf588745378f7fe13b7ce46df04",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/bd7a5c5b7d3c07dcce42d9adf85807958f9da826"
        },
        "date": 1789882401941,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 18.623,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 83.324,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 32.452,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.629,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 31.79,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c78b06f4e76e225b86c1f24ed332fe6037ce3158",
          "message": "chore(deps): update ohmyzsh/ohmyzsh digest to 0b50afd (#112)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-20T12:59:50Z",
          "tree_id": "b3698c0c8088a33b00fcd52e652dbd4cb20ca145",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/c78b06f4e76e225b86c1f24ed332fe6037ce3158"
        },
        "date": 1789909271134,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 23.503,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 102.57,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 33.826,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 6.085,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 43.239,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c44d6de37a1d83d855c40ca176c09ae9b754e4d5",
          "message": "chore(deps): update ohmyzsh/ohmyzsh digest to 6421f8e (#113)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-20T20:36:59Z",
          "tree_id": "8d7079b768e67cee442cf7b5845cc3f393453ad3",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/c44d6de37a1d83d855c40ca176c09ae9b754e4d5"
        },
        "date": 1789936686845,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 20.392,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 86.557,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 33.048,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 6.023,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 37.104,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d5e37f80741781a22848ae5d9da0bbf00db13078",
          "message": "chore(deps): update zsh-users/zsh-completions digest to b5e8e0a (#114)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-21T04:38:53Z",
          "tree_id": "17489120cc6fd8a59b34c0fbd54691b207b2b253",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/d5e37f80741781a22848ae5d9da0bbf00db13078"
        },
        "date": 1789965602294,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 20.115,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 92.655,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 25.22,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.971,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 37.044,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7152f31631bd8fba4fd7589546ec14e2ef84cd29",
          "message": "chore(deps): update ohmyzsh/ohmyzsh digest to e0d3557 (#115)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-22T03:03:46Z",
          "tree_id": "beb56e416fe8fb2fb34de79d59844a412d30b3af",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/7152f31631bd8fba4fd7589546ec14e2ef84cd29"
        },
        "date": 1790046292773,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 19.319,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 84.726,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 30.13,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.687,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 30.454,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5e90ee99b567fa75bbb5e9f9d26b915e861cf871",
          "message": "chore(deps): update ohmyzsh/ohmyzsh digest to 74965c9 (#116)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-23T09:35:40Z",
          "tree_id": "a183ad256218b2db06bae2dfde6e6481dc592e2b",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/5e90ee99b567fa75bbb5e9f9d26b915e861cf871"
        },
        "date": 1790156203168,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 21.648,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 91.618,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 31.787,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.751,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 35.665,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b5a655e6b69832a8a56af10fb6a332483532c487",
          "message": "chore(deps): update ohmyzsh/ohmyzsh digest to 83a0ec7 (#117)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-29T01:34:14Z",
          "tree_id": "8290e5239295ba0e2fea29d31a7f93a38542f54d",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/b5a655e6b69832a8a56af10fb6a332483532c487"
        },
        "date": 1790645727316,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 20.424,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 87.125,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 34.18,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 6.035,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 41.705,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "95c18f2d9711479e695f9399045a26a5a690a705",
          "message": "chore(deps): update ohmyzsh/ohmyzsh digest to 4d4cfc2 (#118)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-29T20:48:12Z",
          "tree_id": "08875cd799cf391a1a4fde60627baa30a699f647",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/95c18f2d9711479e695f9399045a26a5a690a705"
        },
        "date": 1790714969881,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 23.616,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 114.489,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 32.672,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 6.206,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 40.991,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e61c8d8657858e55d34a05c5c3d047286696d022",
          "message": "chore(deps): update ohmyzsh/ohmyzsh digest to d745fbf (#120)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-05T13:11:57Z",
          "tree_id": "856b34921dbc5582de5f20691c53ccd3173b53c5",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/e61c8d8657858e55d34a05c5c3d047286696d022"
        },
        "date": 1791205987752,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 23.076,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 103.255,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 30.802,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.855,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 38.785,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "728ac998e2a822523a7b5b3865ced6e53514e920",
          "message": "chore(deps): update ohmyzsh/ohmyzsh digest to 60c9a7a (#122)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-06T15:51:51Z",
          "tree_id": "1d8c7c48c611d9b48d3f77cab5f9298849a27e11",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/728ac998e2a822523a7b5b3865ced6e53514e920"
        },
        "date": 1791301970249,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 18.426,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 79.271,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 31.976,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.284,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 28.127,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e0cfd867a4588c9ae0f33bb9e9f2079c5e89bb4d",
          "message": "chore(deps): update ohmyzsh/ohmyzsh digest to 9f9b28a (#124)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-09T04:41:19Z",
          "tree_id": "d3c99d7e8f6617a43badb21fa512b35d40d31980",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/e0cfd867a4588c9ae0f33bb9e9f2079c5e89bb4d"
        },
        "date": 1791520943442,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 21.359,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 92.521,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 27.389,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.663,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 35.842,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "07244c70cc8bef7ae4f671de84a09ccbd7d8067e",
          "message": "chore(deps): update ohmyzsh/ohmyzsh digest to 42a4ccb (#125)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-10T01:01:58Z",
          "tree_id": "ddbb730a82739da7647c0ebddea8f86006a66e89",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/07244c70cc8bef7ae4f671de84a09ccbd7d8067e"
        },
        "date": 1791594189395,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 22.562,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 109.41,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 31.466,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 6.853,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 39.475,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "91015bd3b8bd5f642fd70e7c0f4f4239bb21390d",
          "message": "chore(deps): update zsh-users/zsh-completions digest to 6661b4b (#126)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-10T05:23:15Z",
          "tree_id": "904e7ced84ee57f1cdcb4d7f1ee0b5645f37085d",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/91015bd3b8bd5f642fd70e7c0f4f4239bb21390d"
        },
        "date": 1791609865549,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 21.958,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 94.349,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 34.487,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.374,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 37.901,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1cece4ffcb3b310bc12ff50108d0eccbef824fbf",
          "message": "chore(deps): update ohmyzsh/ohmyzsh digest to 48feb57 (#127)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-11T13:13:37Z",
          "tree_id": "d97ad813a964063a4ca984bf5f032d9274c6d507",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/1cece4ffcb3b310bc12ff50108d0eccbef824fbf"
        },
        "date": 1791724482308,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 19.825,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 88.089,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 30.428,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.499,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 31.53,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "75725fce002d69766c167c7e59eaee6a6ccb618f",
          "message": "chore(deps): update ohmyzsh/ohmyzsh digest to 106f987 (#128)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-12T05:38:53Z",
          "tree_id": "bf5a41f1119ef4baaf75d61a6f25d82429fffe5e",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/75725fce002d69766c167c7e59eaee6a6ccb618f"
        },
        "date": 1791783606587,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 26.026,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 114.76,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 37.191,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 6.753,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 45.588,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3663d9010ead9ef4fc839fb21da436194a310af1",
          "message": "chore(deps): update ohmyzsh/ohmyzsh digest to 083c339 (#129)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-13T01:43:58Z",
          "tree_id": "8aea8a128e811a89e5553384281d6d579fc484aa",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/3663d9010ead9ef4fc839fb21da436194a310af1"
        },
        "date": 1791855905257,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 20.432,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 90.835,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 25.005,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.556,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 35.508,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "02e7251fffd159d3c3813b78bc73be9b2c4e7a23",
          "message": "chore(deps): update ohmyzsh/ohmyzsh digest to 964ddf7 (#130)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-13T15:34:51Z",
          "tree_id": "dc8b192333a7ff44ef0c1236ed466e48e70cfe6a",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/02e7251fffd159d3c3813b78bc73be9b2c4e7a23"
        },
        "date": 1791905761587,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 22.625,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 108.601,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 28.308,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 6.348,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 38.822,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b9534f419346042e619e3dd7861bdf7b946dd705",
          "message": "chore(deps): update zsh-users/zsh-completions digest to 989b232 (#133)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-16T14:48:37Z",
          "tree_id": "b591cfa57c57be14567dc634c9c439385a043422",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/b9534f419346042e619e3dd7861bdf7b946dd705"
        },
        "date": 1792162188550,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 23.188,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 113.125,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 31.126,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 6.001,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 37.918,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2d9e423e1871cf5b2534a5d2f50447b5aa46f394",
          "message": "chore(deps): update ohmyzsh/ohmyzsh digest to 0eeaa52 (#134)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-20T22:46:02Z",
          "tree_id": "4bbbe390cbe060bea125a859b4f19afd54211ed7",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/2d9e423e1871cf5b2534a5d2f50447b5aa46f394"
        },
        "date": 1792536424028,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 19.291,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 84.501,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 31.003,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.784,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 34.089,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c2a685ea1e331757bcc72a39c5c1570df65cef3e",
          "message": "chore(deps): update ohmyzsh/ohmyzsh digest to 2100c63 (#135)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-21T15:17:03Z",
          "tree_id": "b051205cdd2e83bbd917ec2330cb71e2bd0110e1",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/c2a685ea1e331757bcc72a39c5c1570df65cef3e"
        },
        "date": 1792596489078,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 23.655,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 111.721,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 32.436,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 6.918,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 37.911,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "tolkonepiu@users.noreply.github.com",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3e7db65fe100fb6dc225bc17307f8969c877c109",
          "message": "chore: remove keybindings plugin",
          "timestamp": "2026-10-23T20:30:36+08:00",
          "tree_id": "a94b5e19b5924febf0a357f79e2bda1d7596225a",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/3e7db65fe100fb6dc225bc17307f8969c877c109"
        },
        "date": 1792758689906,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 19.832,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 81.808,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 16.512,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.508,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 30.897,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "fc37c45fa6d7aabe9474f764271a4c7e7ce747aa",
          "message": "chore(deps): update tolkonepiu/catppuccin-powerlevel10k-themes digest to 2d615eb (#139)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-23T21:31:46Z",
          "tree_id": "1ab277bf9cd9afe084dc7b7bc907e8feaa78c0d1",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/fc37c45fa6d7aabe9474f764271a4c7e7ce747aa"
        },
        "date": 1792791158511,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 17.429,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 76.138,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 19.486,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.035,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 29.052,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9bfcb3cb22d54a7c5ca24ea9eb41c73d19e553de",
          "message": "chore(deps): update tolkonepiu/catppuccin-powerlevel10k-themes digest to 4638fdf (#140)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-24T04:40:49Z",
          "tree_id": "bb985028d9f3823b5810a0c69bfce86f90ee0581",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/9bfcb3cb22d54a7c5ca24ea9eb41c73d19e553de"
        },
        "date": 1792816914984,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 25.493,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 120.698,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 21.634,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 6.559,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 50.994,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d6fbd12d7b82f4c7aa8777d3d57d2125cdc91b34",
          "message": "chore(deps): update ohmyzsh/ohmyzsh digest to d2b7f55 (#141)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-25T20:27:20Z",
          "tree_id": "9ada3661f85d802015b354613622907b33349c3b",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/d6fbd12d7b82f4c7aa8777d3d57d2125cdc91b34"
        },
        "date": 1792960099581,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 23.758,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 94.256,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 20.319,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 6.097,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 32.702,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9af694adf6751d7cc641d72939d9fbefe091b6c2",
          "message": "chore(deps): update ohmyzsh/ohmyzsh digest to 17a2b4c (#144)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-27T23:50:54Z",
          "tree_id": "bc4d98e33f25907304b79d033a4cdca852446d19",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/9af694adf6751d7cc641d72939d9fbefe091b6c2"
        },
        "date": 1793145109184,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 20.444,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 79.084,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 16.933,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.308,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 32.874,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1cd10ea1083221838984f4f5f0cd6b7a7dda3b64",
          "message": "chore(deps): update ohmyzsh/ohmyzsh digest to b509b1c (#145)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-02T19:12:14Z",
          "tree_id": "771363b9d7cd70d0111b163922dec35bcb3e95f3",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/1cd10ea1083221838984f4f5f0cd6b7a7dda3b64"
        },
        "date": 1793646799817,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 23.866,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 108.648,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 21.313,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 6.347,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 39.152,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "tolkonepiu@users.noreply.github.com",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "78a70b7eb6a4f48d6a9c24ee9a03c321c09500d8",
          "message": "chore(deps): update romkatv/powerlevel10k digest to 7ddd1b2",
          "timestamp": "2026-11-06T22:17:26+08:00",
          "tree_id": "9e77155a0e39087d1d4e325e81bf8dc4f59bf71f",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/78a70b7eb6a4f48d6a9c24ee9a03c321c09500d8"
        },
        "date": 1793974711796,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 20.644,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 95.878,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 19.108,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.911,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 41.381,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "tolkonepiu@users.noreply.github.com",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e8fcbfeacc7e2d2462f488d7b8d68e9d76bb3d02",
          "message": "Update .zsh_plugins.txt",
          "timestamp": "2026-11-06T22:21:40+08:00",
          "tree_id": "4b06493af49efd8090f53dcbe4c308c3ea92417d",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/e8fcbfeacc7e2d2462f488d7b8d68e9d76bb3d02"
        },
        "date": 1793974964621,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 19.744,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 82.709,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 20.125,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 15.13,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 33.498,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "24402d08eb41c64dd4b7f5edea1ea050a68ac21b",
          "message": "chore(deps): update ohmyzsh/ohmyzsh digest to cca3bdf (#147)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-06T22:23:04+08:00",
          "tree_id": "2538fd895f31c1c219aa82eae79ca7d469de8403",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/24402d08eb41c64dd4b7f5edea1ea050a68ac21b"
        },
        "date": 1793975054108,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 27.289,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 112.155,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 18.502,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 15.086,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 48.044,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a7d3581b7361fc4abb9b06e1b0eea5913c8d930e",
          "message": "chore(deps): update ohmyzsh/ohmyzsh digest to 6010fb6 (#150)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-10T02:07:07Z",
          "tree_id": "1f3b7c03b152d81f5e33f56dd92a1b124ee98c31",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/a7d3581b7361fc4abb9b06e1b0eea5913c8d930e"
        },
        "date": 1794276493103,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 23.011,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 98.974,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 20.754,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 14.967,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 38.084,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "716a41e12bbed3f66f0ebdd1adb16cb299593580",
          "message": "chore(deps): update romkatv/powerlevel10k digest to 433bb25 (#151)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-10T06:08:52Z",
          "tree_id": "6bfbbc4d477a326e1596f6225fa2967ca97d957e",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/716a41e12bbed3f66f0ebdd1adb16cb299593580"
        },
        "date": 1794291002950,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 24.692,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 106.711,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 19.459,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 13.933,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 36.542,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "tolkonepiu@users.noreply.github.com",
            "name": "Pavel Popov",
            "username": "tolkonepiu"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c23419e950e9dc425d290abd2e87f8e7ffb6784a",
          "message": "feat: replaced zsh-syntax-highlighting with fast-syntax-highlighting",
          "timestamp": "2026-11-10T15:31:26+08:00",
          "tree_id": "cf815624be79ac185190e8e0e6a56894076fa679",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/c23419e950e9dc425d290abd2e87f8e7ffb6784a"
        },
        "date": 1794295951502,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 23.618,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 108.511,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 23.321,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 6.387,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 40.175,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "47ae598e557a88e3be5367edfcdc857170a1b83a",
          "message": "chore(deps): update romkatv/powerlevel10k digest to 64df596 (#153)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-14T01:37:36Z",
          "tree_id": "38388cf32f714ab2b8ef0aa946a5c12a4f258fff",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/47ae598e557a88e3be5367edfcdc857170a1b83a"
        },
        "date": 1794620320635,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 20.906,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 87.64,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 20.06,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.866,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 33.956,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1b9e269926991ba7291566ea75e8fd2c22edd2d1",
          "message": "chore(deps): update tolkonepiu/catppuccin-powerlevel10k-themes digest to 71af4ed (#154)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-15T02:37:15Z",
          "tree_id": "acc06abb15e1cef29bda2deb341d2bc7278a9f31",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/1b9e269926991ba7291566ea75e8fd2c22edd2d1"
        },
        "date": 1794710297262,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 20.915,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 79.928,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 26.969,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 6.906,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 30.936,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d8e20768b6ea0cbfbe09145ea50dcaabea5dd4fa",
          "message": "chore(deps): update ohmyzsh/ohmyzsh digest to c014070 (#155)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-17T06:28:33Z",
          "tree_id": "bbcc5c0e7e388cf973e6525a6940c3c652cd0c13",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/d8e20768b6ea0cbfbe09145ea50dcaabea5dd4fa"
        },
        "date": 1794896975545,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 23.816,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 99.733,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 19.679,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 6.307,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 37.804,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9548bff05ee38a5f78ae235e9d38d8f931b459e3",
          "message": "chore(deps): update romkatv/powerlevel10k digest to 50a35cc (#157)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-19T16:53:49+08:00",
          "tree_id": "b9d4d7c63c5ffcaefdc6bc64cc30fc0e23a01928",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/9548bff05ee38a5f78ae235e9d38d8f931b459e3"
        },
        "date": 1795078495806,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 23.141,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 90.855,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 18.732,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 6.181,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 39.545,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f9ab525ca2a518b2b50bb67c6775462061db6dcc",
          "message": "chore(deps): update ohmyzsh/ohmyzsh digest to 87aa1a9 (#158)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-23T03:03:38Z",
          "tree_id": "766f621c4cbb01bc05f8b6389cea929a2b5332eb",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/f9ab525ca2a518b2b50bb67c6775462061db6dcc"
        },
        "date": 1795403084526,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 21.671,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 90.751,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 20.433,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 6.009,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 38.334,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "82a376eb92260312d60d84386d2a37344a81a6c2",
          "message": "chore(deps): update ohmyzsh/ohmyzsh digest to 6c31a91 (#160)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-24T05:51:12Z",
          "tree_id": "67c2e5f16446832b1855dd77d440a492edd9cc8b",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/82a376eb92260312d60d84386d2a37344a81a6c2"
        },
        "date": 1795499533112,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 19.46,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 77.849,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 22.117,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.273,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 31.815,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "fdc56f9969d700422ac31e7892d0ab26a677ea87",
          "message": "chore(deps): update ohmyzsh/ohmyzsh digest to 1eebae3 (#161)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-26T01:34:54Z",
          "tree_id": "cefcefec5d7c6e04fc4a885e16b0969b3cc88cb0",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/fdc56f9969d700422ac31e7892d0ab26a677ea87"
        },
        "date": 1795656963579,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 29.788,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 131.808,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 23.114,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 7.2,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 50.463,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "aafbd6c56b48e58b26ae4a9e745eaf3b188b41c5",
          "message": "chore(deps): update ohmyzsh/ohmyzsh digest to abfce72 (#163)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-27T06:34:02Z",
          "tree_id": "b2f20c613522c3b21ac0b875e4d757cc5d7255d2",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/aafbd6c56b48e58b26ae4a9e745eaf3b188b41c5"
        },
        "date": 1795761303440,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 21.871,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 84.41,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 27.794,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.659,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 30.991,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "761f012e9863278f9b929301941d49a59f1c4934",
          "message": "chore(deps): update ohmyzsh/ohmyzsh digest to 44a5dec (#164)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-28T10:34:52Z",
          "tree_id": "84d70544dc174eada31ef787d764b45cec0516b4",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/761f012e9863278f9b929301941d49a59f1c4934"
        },
        "date": 1795862163702,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 24.824,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 96.303,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 23.811,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.713,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 39.327,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a78c0440a79c4d8394284cea8768a545f7027083",
          "message": "chore(deps): update ohmyzsh/ohmyzsh digest to e0fb74a (#165)",
          "timestamp": "2026-11-29T11:43:19+08:00",
          "tree_id": "9ddd3066874aa69819dffb3bff00d299a5325c0f",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/a78c0440a79c4d8394284cea8768a545f7027083"
        },
        "date": 1795923862564,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 24.007,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 88.458,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 20.256,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 6.38,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 32.262,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e08610a697846742530f27b7bf71d7ca673c4c03",
          "message": "chore(deps): update ohmyzsh/ohmyzsh digest to f8277e5 (#166)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-29T21:25:53Z",
          "tree_id": "9b3cd65a492eeea9e4a4377a0a23d2df6e2b338d",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/e08610a697846742530f27b7bf71d7ca673c4c03"
        },
        "date": 1795987607672,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 19.955,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 79.017,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 22.126,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.316,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 30.987,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6d66972b074e43947a52a789b5fb83c7f1b64d4f",
          "message": "chore(deps): update zsh-users/zsh-completions digest to 80894da (#167)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-30T10:44:56Z",
          "tree_id": "9d19ff3de1b1c05b9b1058442685dda420f99480",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/6d66972b074e43947a52a789b5fb83c7f1b64d4f"
        },
        "date": 1796035559447,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 25.682,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 103.908,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 21.259,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 6.147,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 37.841,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8f5de23e8b3b00c5b2d52500f733fb84241fb299",
          "message": "chore(deps): update mattmc3/ez-compinit digest to efea5ac (#168)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-02T17:06:27+08:00",
          "tree_id": "df4e764d04559fa408c5f50e2db1a0a81d43b06d",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/8f5de23e8b3b00c5b2d52500f733fb84241fb299"
        },
        "date": 1796202443788,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 21.435,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 88.479,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 22.49,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.951,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 34.79,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0139c89e26c290af5c603b7bb737f292bd88c9b5",
          "message": "chore(deps): update ohmyzsh/ohmyzsh digest to 8ba0ed4 (#170)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-03T04:42:18Z",
          "tree_id": "9f4448f7f74bc5dbb48d88d21a7b473c4430b20a",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/0139c89e26c290af5c603b7bb737f292bd88c9b5"
        },
        "date": 1796272992222,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 19.826,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 80.738,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 16.619,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.541,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 30.537,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a2676205246d44945e574b07d7225b1d9d088b8f",
          "message": "chore(deps): update ohmyzsh/ohmyzsh digest to 0714031 (#171)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-04T01:58:25Z",
          "tree_id": "c86e2edc5491efa8e157f46c6aca839d99a91dec",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/a2676205246d44945e574b07d7225b1d9d088b8f"
        },
        "date": 1796349573894,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 33.073,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 139.698,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 27.01,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 8.062,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 55.474,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0a214323c5720f376ae584e4b208e87e2f9ef208",
          "message": "chore(deps): update ohmyzsh/ohmyzsh digest to bb9193f (#172)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-04T20:29:09Z",
          "tree_id": "503ff64c25e3a58f2d8bfada33733ad5b24deb7a",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/0a214323c5720f376ae584e4b208e87e2f9ef208"
        },
        "date": 1796416222373,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 23.969,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 110.312,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 23.906,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 6.982,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 53.319,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c45c70748b12668333f88bdab23c77c522651e2d",
          "message": "chore(deps): update zsh-users/zsh-completions digest to b595603 (#173)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-05T02:57:57Z",
          "tree_id": "dbd42259f033ec6dbb91264d09f00502dec86282",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/c45c70748b12668333f88bdab23c77c522651e2d"
        },
        "date": 1796439539833,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 22.634,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 99.262,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 17.514,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 6.355,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 35.816,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a8f0e82a02905abb2d6a03033d19cdbcc336afaa",
          "message": "chore(deps): update ohmyzsh/ohmyzsh digest to 2dee1cb (#174)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-05T05:46:15Z",
          "tree_id": "5a900cd444fd44e3db155f8b05762825d7b0eee4",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/a8f0e82a02905abb2d6a03033d19cdbcc336afaa"
        },
        "date": 1796449641429,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 25.807,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 100.343,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 19.121,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 6.614,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 38.618,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b8b2306b36df6b0d79d857e733daae0a9e2bd85f",
          "message": "chore(deps): update romkatv/powerlevel10k digest to 610ca4e (#175)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-06T14:00:24Z",
          "tree_id": "455d3721425144d9191c9da9bc9028fa70199c5a",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/b8b2306b36df6b0d79d857e733daae0a9e2bd85f"
        },
        "date": 1796565681604,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 23.205,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 91.994,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 18.061,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 6.126,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 36.433,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "18b84620ca0571f85db0ba366d83c6da80a80c5a",
          "message": "chore(deps): update ohmyzsh/ohmyzsh digest to f79c2db (#176)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-08T08:05:23Z",
          "tree_id": "4b436548a696eb90b0c8a8f5a3218fb4ea0fca46",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/18b84620ca0571f85db0ba366d83c6da80a80c5a"
        },
        "date": 1796717181046,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 21.975,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 88.893,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 23.907,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.988,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 35.629,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ed8149120ec02efb20a3106ec0ef70d06244990b",
          "message": "chore(deps): update ohmyzsh/ohmyzsh digest to d7e1ad2 (#177)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-09T02:59:29Z",
          "tree_id": "a28cf6b79d89163fda4cb3becba2b321be6ac659",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/ed8149120ec02efb20a3106ec0ef70d06244990b"
        },
        "date": 1796785235826,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 26.127,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 110.103,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 19.594,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 6.889,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 39.659,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5da10a4517fa141bfd61ba1afc98d15efb2f221d",
          "message": "chore(deps): update zsh-users/zsh-completions digest to cd09686 (#178)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-09T06:50:10Z",
          "tree_id": "c6ba40ea7050ae7532cc4ae6fb05fdf9346925cb",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/5da10a4517fa141bfd61ba1afc98d15efb2f221d"
        },
        "date": 1796799069869,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 23.834,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 103.951,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 18.146,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.97,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 37.817,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "fdeac83f96efdf97302a0a1045471bb283613bfa",
          "message": "chore(deps): update ohmyzsh/ohmyzsh digest to ee24ce5 (#179)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-10T04:07:47Z",
          "tree_id": "097446fbfbbfad74f84b8b3cbb78b9ecdfb0f1c9",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/fdeac83f96efdf97302a0a1045471bb283613bfa"
        },
        "date": 1796875734275,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 23.335,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 97.951,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 27.568,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 7.406,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 53.266,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "929ce9d3b0e584c0417946ed85a12f0e63515ab4",
          "message": "chore(deps): update romkatv/powerlevel10k digest to 00919c4 (#181)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-10T18:35:04Z",
          "tree_id": "5a9fcc0fd4f2c04728f6f7c2d0ed3cb3dcd9237c",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/929ce9d3b0e584c0417946ed85a12f0e63515ab4"
        },
        "date": 1796927769088,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 25.546,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 108.902,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 20.512,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 6.943,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 40.313,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "44d890a4fb874a734092babed1f5a9461a63f8b2",
          "message": "chore(deps): update ohmyzsh/ohmyzsh digest to 8e3f188 (#182)",
          "timestamp": "2026-12-11T11:46:19+08:00",
          "tree_id": "31ac7703c12c3e8c2748d97c8339ee8f8247c850",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/44d890a4fb874a734092babed1f5a9461a63f8b2"
        },
        "date": 1796960845355,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 24.524,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 104.051,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 21.479,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 6.192,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 40.62,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "bb2d577e26fea1925c042d023ecba5da935d0695",
          "message": "chore(deps): update ohmyzsh/ohmyzsh digest to 102f98a (#184)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-13T16:41:34Z",
          "tree_id": "1c32469062ebf07ef94bb11f30b5db8d3be056f1",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/bb2d577e26fea1925c042d023ecba5da935d0695"
        },
        "date": 1797180467253,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 25.063,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 100.872,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 24.819,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 7.061,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 50,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ce89c5ee6258c75578e7b7a30be3c27506888551",
          "message": "chore(deps): update ohmyzsh/ohmyzsh digest to c87fd60 (#185)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-14T05:39:44Z",
          "tree_id": "c4b4c1fd38edc0e5714a168eaf3bee0d34be341c",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/ce89c5ee6258c75578e7b7a30be3c27506888551"
        },
        "date": 1797226845813,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 21.654,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 89.496,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 18.865,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 6.57,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 31.758,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b78c58b05d4afda2d6165d9edb5483a96be8c655",
          "message": "chore(deps): update ohmyzsh/ohmyzsh digest to 119916d (#186)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-15T04:09:18Z",
          "tree_id": "4bbe7b65805f3140261767a732c3254dd33834bb",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/b78c58b05d4afda2d6165d9edb5483a96be8c655"
        },
        "date": 1797307824292,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 27.66,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 101.343,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 25.403,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.862,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 45.058,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c2ddadd59ae24740f3900f92eac5365ece584f85",
          "message": "chore(deps): update zsh-users/zsh-completions digest to 496e684 (#187)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-15T09:50:07Z",
          "tree_id": "8c6b0f1fb90af0e88e33decebe584d6e9b58946e",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/c2ddadd59ae24740f3900f92eac5365ece584f85"
        },
        "date": 1797328287125,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 23.595,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 92.715,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 25.04,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 6.198,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 40.143,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "51f8c6f168c596d98b8b1a5c529fe6a32de93ce4",
          "message": "chore(deps): update ohmyzsh/ohmyzsh digest to 4f609c7 (#188)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-15T22:15:22Z",
          "tree_id": "c7b5ff0374c651c8efbf82efdc2efce2827fdda5",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/51f8c6f168c596d98b8b1a5c529fe6a32de93ce4"
        },
        "date": 1797372989751,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 25.751,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 105.347,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 24.352,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 6.707,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 45.859,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7046818d0db23eadbfd6462c81c4ffbe5ba92352",
          "message": "chore(deps): update ohmyzsh/ohmyzsh digest to 00c1411 (#190)",
          "timestamp": "2026-12-17T11:45:10+08:00",
          "tree_id": "d629ead5640a7ee76a8fdfde63009fc705a8607c",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/7046818d0db23eadbfd6462c81c4ffbe5ba92352"
        },
        "date": 1797479175279,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 21.815,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 87.634,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 18.914,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.946,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 34.696,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "972e1da1579fe027eec6703b5247dfbf215d57be",
          "message": "chore(deps): update zsh-users/zsh-completions digest to bb0a038 (#196)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-25T09:38:38Z",
          "tree_id": "0b2454a5733be60c15b984c22efdcdf007d2ff79",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/972e1da1579fe027eec6703b5247dfbf215d57be"
        },
        "date": 1798192181210,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 23.442,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 94.256,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 18.646,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.764,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 32.261,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "466396170d26d188965cd451187a87550bbd50d1",
          "message": "chore(deps): update ohmyzsh/ohmyzsh digest to 85eb471 (#194)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-23T22:26:37+08:00",
          "tree_id": "07fe7de8219bb6a27aa4bc64e2712ded93c47371",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/466396170d26d188965cd451187a87550bbd50d1"
        },
        "date": 1798448812354,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 23.185,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 103.442,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 19.427,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 6.666,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 38.434,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "fe65608e70d31f040180f2ef6c6662441556fb77",
          "message": "chore(deps): update ohmyzsh/ohmyzsh digest to 3552067 (#197)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-28T03:03:46Z",
          "tree_id": "2677db9560b4b598809dd20cfacae21bbe6080bc",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/fe65608e70d31f040180f2ef6c6662441556fb77"
        },
        "date": 1798449096553,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 27.747,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 112.484,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 22.255,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 7.399,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 46.136,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e9321adc18121c7223b4e48227e5b0f4122e4589",
          "message": "chore(deps): update ohmyzsh/ohmyzsh digest to e6e7b7e (#199)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-29T08:00:25Z",
          "tree_id": "1a30de3829382a6d4ff78e43348b906ec06f400e",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/e9321adc18121c7223b4e48227e5b0f4122e4589"
        },
        "date": 1798531592061,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 29.207,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 117.245,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 21.461,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 7.325,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 37.183,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ff2484c24801a47912a383d562354cc600ac49e5",
          "message": "chore(deps): update ohmyzsh/ohmyzsh digest to 7637d03 (#201)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-29T23:59:55+08:00",
          "tree_id": "7f7bfcde702c0eca4799c449af47346b35ee9c69",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/ff2484c24801a47912a383d562354cc600ac49e5"
        },
        "date": 1798560056162,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 20.904,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 81.869,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 18.526,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.491,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 33.279,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "aea6e8d21bc667a929a74c2486a0e90009202e7e",
          "message": "chore(deps): update zsh-users/zsh-completions digest to 5ba9d70 (#200)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-30T10:55:34Z",
          "tree_id": "a200ccfe197562d29729eb3ac19fb192516e5cf1",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/aea6e8d21bc667a929a74c2486a0e90009202e7e"
        },
        "date": 1798628794160,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 21.786,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 87.947,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 17.752,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.699,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 34.564,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a59b4fbeb8aae7ecd9386cf32b1f0259df3b6f3b",
          "message": "chore(deps): update ohmyzsh/ohmyzsh digest to 632ed7f (#202)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-31T19:38:04+08:00",
          "tree_id": "23629d27cbcd17a1f3e2e7b4f81e4e1eb76b24da",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/a59b4fbeb8aae7ecd9386cf32b1f0259df3b6f3b"
        },
        "date": 1798717148133,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 28.512,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 102.735,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 23.536,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 6.438,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 42.03,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "89b9900fbdf7c090ab3e15bee2d23f5cd343d99a",
          "message": "chore(deps): update zsh-users/zsh-completions digest to 642da3a (#204)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2027-01-01T12:35:53Z",
          "tree_id": "c9e053f49b2fa063fb4792f6e8472b98625b5ac7",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/89b9900fbdf7c090ab3e15bee2d23f5cd343d99a"
        },
        "date": 1798807010735,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 20.951,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 82.699,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 18.058,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.592,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 35.496,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "19ceb38bc38e5297203743aab57e8421859f54c5",
          "message": "chore(deps): update romkatv/powerlevel10k digest to 0e9b782 (#205)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2027-01-01T21:01:54Z",
          "tree_id": "fac6e34f82cbec7e25dda7fd5c18a994d5f6db27",
          "url": "https://github.com/tolkonepiu/zdotdir/commit/19ceb38bc38e5297203743aab57e8421859f54c5"
        },
        "date": 1798837672009,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "first_prompt_lag_ms",
            "value": 21.41,
            "unit": "ms"
          },
          {
            "name": "first_command_lag_ms",
            "value": 83.146,
            "unit": "ms"
          },
          {
            "name": "command_lag_ms",
            "value": 20.017,
            "unit": "ms"
          },
          {
            "name": "input_lag_ms",
            "value": 5.805,
            "unit": "ms"
          },
          {
            "name": "exit_time_ms",
            "value": 37.173,
            "unit": "ms"
          }
        ]
      }
    ]
  }
}