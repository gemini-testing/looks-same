'use strict';

const ImageBase = require('../image-base');
const {validatePngHeader} = require('../validators');

module.exports = class IMGBuffer extends ImageBase {
    constructor(buffer) {
        super();

        validatePngHeader(buffer);
        this._buffer = buffer;
    }

    get buffer() {
        return this._buffer;
    }
};
