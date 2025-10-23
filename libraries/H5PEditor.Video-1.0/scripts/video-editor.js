/**
 * Video Editor
 */
H5PEditor.Video = (function ($, EventDispatcher) {
  'use strict';

  /**
   * Constructor function.
   */
  function C(options, id) {
    var self = this;
    EventDispatcher.call(self);
    
    // Extend defaults with provided options
    this.options = $.extend(true, {}, {
      sources: [],
      startScreenOptions: {
        title: '',
        hideStartTitle: false,
        shortStartDescription: '',
        poster: ''
      }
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
    return '<div class="h5p-video-editor"></div>';
  };

  /**
   * Create editor interface
   */
  C.prototype.createEditor = function () {
    var self = this;
    
    // Create video sources section
    var $sourcesSection = $('<div class="h5p-editor-section"><h3>Video Sources</h3></div>');
    this.$.append($sourcesSection);

    // Create start screen options section
    var $startScreenSection = $('<div class="h5p-editor-section"><h3>Start Screen Options</h3></div>');
    this.$.append($startScreenSection);
  };

  return C;
})(H5P.jQuery, H5P.EventDispatcher);