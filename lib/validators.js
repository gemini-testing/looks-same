'use strict';

const {PNG, REQUIRED_IMAGE_FIELDS, REQUIRED_BOUNDING_BOX_FIELDS} = require('./constants');

const validateRequiredFields = (value, fields) => {
    [].concat(fields).forEach((field) => {
        if (!value || !Object.hasOwn(value, field)) {
            throw new TypeError(`Field "${field}" does not exist in ${JSON.stringify(value)}`);
        }
    });
};

const validateBoundingBoxCoords = ({boundingBox}) => {
    if (boundingBox.left > boundingBox.right) {
        throw new TypeError('"left" coordinate in "boundingBox" field cannot be greater than "right"');
    }

    if (boundingBox.top > boundingBox.bottom) {
        throw new TypeError('"top" coordinate in "boundingBox" field cannot be greater than "bottom"');
    }
};

exports.validatePngHeader = (buffer) => {
    if (buffer.length === 0) {
        throw new Error('Empty PNG image');
    }

    if (buffer.length < PNG.HEIGHT_OFFSET + 4 || !buffer.subarray(0, PNG.SIGNATURE.length).equals(PNG.SIGNATURE)) {
        throw new Error('Invalid PNG header: expected a PNG signature and image dimensions');
    }
};

exports.validateImages = (img1, img2) => {
    [img1, img2].forEach((i) => {
        if (Buffer.isBuffer(i) || i === null || typeof i !== 'object') {
            return;
        }

        validateRequiredFields(i, REQUIRED_IMAGE_FIELDS);
        validateRequiredFields(i.boundingBox, REQUIRED_BOUNDING_BOX_FIELDS);
        validateBoundingBoxCoords(i);
    });
};
