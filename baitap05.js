var Rectangle = /** @class */ (function () {
    function Rectangle(width, height) {
        this.width = width;
        this.height = height;
    }
    Rectangle.prototype.getWidth = function () {
        return this.width;
    };
    Rectangle.prototype.getHeight = function () {
        return this.height;
    };
    Rectangle.prototype.setWidth = function (width) {
        if (width > 0)
            this.width = width;
    };
    Rectangle.prototype.setHeight = function (height) {
        if (height > 0)
            this.height = height;
    };
    Rectangle.prototype.getArea = function () {
        return this.width * this.height;
    };
    Rectangle.prototype.getPerimeter = function () {
        return 2 * (this.width + this.height);
    };
    return Rectangle;
}());
var rect = new Rectangle(5, 10);
console.log("Chi\u1EC1u r\u1ED9ng: ".concat(rect.getWidth()));
console.log("Chi\u1EC1u d\u00E0i: ".concat(rect.getHeight()));
console.log("Chu vi: ".concat(rect.getPerimeter()));
console.log("Di\u1EC7n t\u00EDch: ".concat(rect.getArea()));
rect.setWidth(8);
rect.setHeight(12);
console.log("\nSau khi c\u1EADp nh\u1EADt:");
console.log("Chi\u1EC1u r\u1ED9ng: ".concat(rect.getWidth()));
console.log("Chi\u1EC1u d\u00E0i: ".concat(rect.getHeight()));
console.log("Chu vi: ".concat(rect.getPerimeter()));
console.log("Di\u1EC7n t\u00EDch: ".concat(rect.getArea()));
