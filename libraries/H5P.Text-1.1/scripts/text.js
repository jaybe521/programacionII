/**
 * Text
 */
H5P.Text = (function ($, EventDispatcher) {
  'use strict';

  /**
   * Constructor function.
   */
  function C(options, id) {
    var self = this;
    EventDispatcher.call(self);
    
    // Extend defaults with provided options
    this.options = $.extend(true, {}, {
      text: ''
    }, options);

    // Keep provided id
    this.id = id;

    // Initialize
    this.$ = $(this.createWrapper());
    this.attach();
  }

  // Inheritance
  C.prototype = Object.create(EventDispatcher.prototype);
  C.prototype.constructor = C;

  /**
   * Attach function called by H5P framework.
   */
  C.prototype.attach = function ($container) {
    var self = this;
    
    if ($container !== undefined) {
      this.$.appendTo($container);
    }

    // Create text content
    this.createText();
  };

  /**
   * Create wrapper element
   */
  C.prototype.createWrapper = function () {
    return '<div class="h5p-text"></div>';
  };

  /**
   * Create text content
   */
  C.prototype.createText = function () {
    var $text = $('<div class="h5p-text-content">' + this.options.text + '</div>');
    this.$.append($text);
  };

  return C;
})(H5P.jQuery, H5P.EventDispatcher);