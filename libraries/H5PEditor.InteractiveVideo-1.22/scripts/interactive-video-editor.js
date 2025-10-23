/**
 * Interactive Video Editor
 */
H5PEditor.InteractiveVideo = (function ($, EventDispatcher) {
  'use strict';

  /**
   * Constructor function.
   */
  function C(options, id) {
    var self = this;
    EventDispatcher.call(self);
    
    // Extend defaults with provided options
    this.options = $.extend(true, {}, {
      video: {
        sources: []
      },
      interactions: [],
      summary: {}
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

    // Create editor interface
    this.createEditor();
  };

  /**
   * Create wrapper element
   */
  C.prototype.createWrapper = function () {
    return '<div class="h5p-interactive-video-editor"></div>';
  };

  /**
   * Create editor interface
   */
  C.prototype.createEditor = function () {
    var self = this;
    
    // Create video section
    var $videoSection = $('<div class="h5p-editor-section"><h3>Video</h3></div>');
    this.$.append($videoSection);

    // Create interactions section
    var $interactionsSection = $('<div class="h5p-editor-section"><h3>Interactions</h3></div>');
    this.$.append($interactionsSection);

    // Create summary section
    var $summarySection = $('<div class="h5p-editor-section"><h3>Summary</h3></div>');
    this.$.append($summarySection);
  };

  return C;
})(H5P.jQuery, H5P.EventDispatcher);