var assert = require('assert');
var makerjs = require('../dist/index.js')

describe('Outline', function () {

    it('should preserve a supplied far point when outlining at the arc radius', function () {
        [1.99, 2, 2.01].forEach(function (distance) {
            var shape = makerjs.model.combineUnion(
                { paths: { circle: new makerjs.paths.Circle([0, 0], 2) } },
                makerjs.model.move(new makerjs.models.Rectangle(4, 6), [-2, -6])
            );
            var farPoint = [1234.1234, 2143.56789];
            var options = { farPoint: farPoint };
            var outline = makerjs.model.outline(shape, distance, 0, false, options);
            var extents = makerjs.measure.modelExtents(outline);

            assert.strictEqual(options.farPoint, farPoint);
            assert.deepStrictEqual(extents.low, [-2 - distance, -6 - distance]);
            assert.deepStrictEqual(extents.high, [2 + distance, 2 + distance]);
        });
    });

    it('should classify translated outlines in absolute coordinates', function () {
        var rectangle = makerjs.model.move(new makerjs.models.Rectangle(10, 10), [100, 100]);
        var outside = makerjs.model.outline(rectangle, 2, 0, false, { farPoint: [1234.1234, 2143.56789] });
        var inside = makerjs.model.outline(rectangle, 2, 0, true, { farPoint: [1234.1234, 2143.56789] });

        assert.deepStrictEqual(makerjs.measure.modelExtents(outside).low, [98, 98]);
        assert.deepStrictEqual(makerjs.measure.modelExtents(outside).high, [112, 112]);
        assert.deepStrictEqual(makerjs.measure.modelExtents(inside).low, [102, 102]);
        assert.deepStrictEqual(makerjs.measure.modelExtents(inside).high, [108, 108]);
    });

    it('should use the supplied far point when selecting contours', function () {
        var originalIsPointInsideModel = makerjs.measure.isPointInsideModel;
        var farPoint = [1234.1234, 2143.56789];
        var classifications = 0;
        try {
            makerjs.measure.isPointInsideModel = function (point, model, options) {
                if (!options.measureAtlas) {
                    classifications++;
                    assert.strictEqual(options.farPoint, farPoint);
                }
                return originalIsPointInsideModel.apply(this, arguments);
            };
            makerjs.model.outline(new makerjs.models.Rectangle(10, 10), 2, 0, false, { farPoint: farPoint });
            assert(classifications > 0);
        } finally {
            makerjs.measure.isPointInsideModel = originalIsPointInsideModel;
        }
    });

    it('should inset twice', function () {
        var ellipse = new makerjs.models.Ellipse(100, 100);
        var insettedEllipse = makerjs.model.outline(ellipse, 5, 1, true);
        var insettedEllipse2 = makerjs.model.outline(insettedEllipse, 5, 1, true);

        var model = { models: { ellipse, insettedEllipse, insettedEllipse2 } };
        var chains = makerjs.model.findChains(model);

        assert.equal(chains.length, 3);
    });

    it('should bevel', function () {
        var star = makerjs.model.rotate(new makerjs.models.Star(5, 100), 18);
        var rounded = makerjs.model.expandPaths(star, 10, 0);
        var pointed = makerjs.model.expandPaths(star, 10, 1);
        var beveled = makerjs.model.expandPaths(star, 10, 2);

        var model = {
            models: {
                star: star,
                rounded: makerjs.model.move(rounded, [240, 0]),
                pointed: makerjs.model.move(pointed, [480, 0]),
                beveled: makerjs.model.move(beveled, [720, 0])

            }
        };

        var chains = makerjs.model.findChains(model);
        assert.equal(chains.length, 7);
    })
});
