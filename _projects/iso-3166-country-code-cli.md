---
path: '/iso-3166-country-code-cli'
date: '13/02/2019'
title: 'Offline iso3166 country code CLI'
something: 'something2'
posttype: 'project'
category: 'javascript'
description: 'I designed a train map for the Mumbai train system'
tags:
  - 'javascript'
  - 'hoisting'
---

![status code checker](/images/projects/country-code-cli/iso3166-country-code-cli.png)

I built a tool that lets me look up ISO 3166 country codes offline and straight from within the command line.

## Setup

You can find the NPM module here: [npmjs.com/package/iso3166-country-codes-cli](https://www.npmjs.com/package/iso3166-country-codes-cli)

Install the npm module globally

```bash
npm install -g iso3166-country-codes-cli
```
## Usage

You should now be able to use it by typing `cntry` followed by a search term. The search uses fuzzy search, so non-exact search terms should give you some matches.

```bash
~ cntry zimbabwe

{ name: 'Zimbabwe', alpha2: 'ZW', alpha3: 'ZWE', numeric: '716' }
{ name: 'Zambia', alpha2: 'ZM', alpha3: 'ZMB', numeric: '894' }
{ name: 'Mozambique', alpha2: 'MZ', alpha3: 'MOZ', numeric: '508' }
```
You can also use the `-r` flag to do a reverse search. For eg:

```bash
~ cntry CN -r

{ name: 'China', alpha2: 'CN', alpha3: 'CHN', numeric: '156' }
{ name: 'Pitcairn', alpha2: 'PN', alpha3: 'PCN', numeric: '612' }

```

## Suggest changes

Feel free to suggest changes. The code repository is [here](https://github.com/nkhil/iso3166-country-codes-cli)

