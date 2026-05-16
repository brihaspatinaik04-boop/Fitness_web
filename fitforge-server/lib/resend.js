'use strict';

const { Resend } = require('resend');
const settings = require('../config/settings');

const resend = new Resend(settings.resend.apiKey);

module.exports = resend;
