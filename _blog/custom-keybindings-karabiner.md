---
path: '/custom-keybindings-karabiner'
date: '13/02/2019'
title: 'Custom keybindings using Karabiner'
something: 'something2'
posttype: 'project'
category: 'javascript'
description: 'Mobile app that reminds you about upcoming bank holidays'
tags:
  - 'javascript'
  - 'hoisting'
---

The [Karabiner](https://karabiner-elements.pqrs.org/) mac app allows you to install customisations to MacOs keyboards.

I've consistently used these keybindings for fun and profit for a little over a year (as of October 2024). I've cobbled these up from the internet, and maybe edited them to fit my needs.

## Fn + HJKL

I find myself having to move my hand down to the arrow keys (bottom right) a whole lot. Doing these over and over gets tiresome, and can cause strain.

Some of my use-cases where I have to quickly go to the arrow keys are

- Tryign to get to the last command on the terminal (by pressing ↑)
- Writing some text in a browser, and using ↓ to select a suggestion
- trying to get to the next line in a document, or while taking notes.

This keybinding lets me access the 'down' or 'up' arrows via the `Fn + j` or `Fn + k` combinations respectively. I should say that `Fn + h` and `Fn + l` also work reliably, but I don't use them a whole lot.

```json
{
    "description": "Map Fn + h/j/k/l to Arrows",
    "manipulators": [
        {
            "from": {
                "key_code": "h",
                "modifiers": {
                    "mandatory": ["fn"],
                    "optional": ["any"]
                }
            },
            "to": [{ "key_code": "left_arrow" }],
            "type": "basic"
        },
        {
            "from": {
                "key_code": "j",
                "modifiers": {
                    "mandatory": ["fn"],
                    "optional": ["any"]
                }
            },
            "to": [{ "key_code": "down_arrow" }],
            "type": "basic"
        },
        {
            "from": {
                "key_code": "k",
                "modifiers": {
                    "mandatory": ["fn"],
                    "optional": ["any"]
                }
            },
            "to": [{ "key_code": "up_arrow" }],
            "type": "basic"
        },
        {
            "from": {
                "key_code": "l",
                "modifiers": {
                    "mandatory": ["fn"],
                    "optional": ["any"]
                }
            },
            "to": [{ "key_code": "right_arrow" }],
            "type": "basic"
        }
    ]
}
```

## WASD to arrow keys

I don't really use the CAPSLOCK key on my keyboard, so I opted to turn it into a toggle to make the WASD keys into arrow keys. I use this a lot for trivial things. For instance, when I need to do `CMD + Shift + down-arrow`, I can do this with one hand using this toggle.

```json
{
    "description": "WASD arrow Keys toggled by Capslock",
    "manipulators": [
        {
            "conditions": [
                {
                    "name": "wasd_arrow_keys_mode",
                    "type": "variable_unless",
                    "value": 1
                }
            ],
            "from": {
                "key_code": "caps_lock",
                "modifiers": { "optional": ["any"] }
            },
            "to": [
                {
                    "set_variable": {
                        "name": "wasd_arrow_keys_mode",
                        "value": 1
                    }
                }
            ],
            "type": "basic"
        },
        {
            "conditions": [
                {
                    "name": "wasd_arrow_keys_mode",
                    "type": "variable_if",
                    "value": 1
                }
            ],
            "from": {
                "key_code": "caps_lock",
                "modifiers": { "optional": ["any"] }
            },
            "to": [
                {
                    "set_variable": {
                        "name": "wasd_arrow_keys_mode",
                        "value": 0
                    }
                }
            ],
            "type": "basic"
        },
        {
            "conditions": [
                {
                    "name": "wasd_arrow_keys_mode",
                    "type": "variable_if",
                    "value": 1
                }
            ],
            "from": {
                "key_code": "a",
                "modifiers": { "optional": ["any"] }
            },
            "to": [{ "key_code": "left_arrow" }],
            "type": "basic"
        },
        {
            "conditions": [
                {
                    "name": "wasd_arrow_keys_mode",
                    "type": "variable_if",
                    "value": 1
                }
            ],
            "from": {
                "key_code": "s",
                "modifiers": { "optional": ["any"] }
            },
            "to": [{ "key_code": "down_arrow" }],
            "type": "basic"
        },
        {
            "conditions": [
                {
                    "name": "wasd_arrow_keys_mode",
                    "type": "variable_if",
                    "value": 1
                }
            ],
            "from": {
                "key_code": "w",
                "modifiers": { "optional": ["any"] }
            },
            "to": [{ "key_code": "up_arrow" }],
            "type": "basic"
        },
        {
            "conditions": [
                {
                    "name": "wasd_arrow_keys_mode",
                    "type": "variable_if",
                    "value": 1
                }
            ],
            "from": {
                "key_code": "d",
                "modifiers": { "optional": ["any"] }
            },
            "to": [{ "key_code": "right_arrow" }],
            "type": "basic"
        }
    ]
}
```
