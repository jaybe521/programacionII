/**
 * Summary
 */
H5P.Summary = (function ($, EventDispatcher) {
  'use strict';

  /**
   * Constructor function.
   */
  function C(options, id) {
    var self = this;
    EventDispatcher.call(self);
    
    // Extend defaults with provided options
    this.options = $.extend(true, {}, {
      intro: '',
      summaries: []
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

    // Create intro
    if (this.options.intro) {
      this.createIntro();
    }

    // Create summaries
    this.createSummaries();
  };

  /**
   * Create wrapper element
   */
  C.prototype.createWrapper = function () {
    return '<div class="h5p-summary"></div>';
  };

  /**
   * Create intro
   */
  C.prototype.createIntro = function () {
    var $intro = $('<div class="h5p-summary-intro">' + this.options.intro + '</div>');
    this.$.append($intro);
  };

  /**
   * Create summaries
   */
  C.prototype.createSummaries = function () {
    var self = this;
    var $summaries = $('<div class="h5p-summaries"></div>');
    
    this.options.summaries.forEach(function (summary, index) {
      var $summary = $('<div class="h5p-summary-item" data-index="' + index + '"></div>');
      
      // Create statement
      var $statement = $('<div class="h5p-summary-statement">' + summary.statement + '</div>');
      $summary.append($statement);
      
      // Create sub content if available
      if (summary.subContent) {
        var $subContent = $('<div class="h5p-summary-content"></div>');
        $subContent.html(summary.subContent.params.text);
        $summary.append($subContent);
      }
      
      $summaries.append($summary);
    });

    this.$.append($summaries);
  };

  return C;
})(H5P.jQuery, H5P.EventDispatcher);