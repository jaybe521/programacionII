/**
 * Video
 */
H5P.Video = (function ($, EventDispatcher) {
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

    // Create video element
    this.createVideo();
  };

  /**
   * Create wrapper element
   */
  C.prototype.createWrapper = function () {
    return '<div class="h5p-video"></div>';
  };

  /**
   * Create video element
   */
  C.prototype.createVideo = function () {
    var self = this;
    var $video = $('<video controls preload="metadata"></video>');
    
    // Add video sources
    if (this.options.sources) {
      this.options.sources.forEach(function (source) {
        $video.append('<source src="' + source.path + '" type="' + source.mime + '">');
      });
    }

    // Add poster if available
    if (this.options.startScreenOptions.poster) {
      $video.attr('poster', this.options.startScreenOptions.poster);
    }

    // Add event listeners
    $video.on('loadstart', function () {
      self.trigger('loadstart');
    });

    $video.on('loadeddata', function () {
      self.trigger('loadeddata');
    });

    $video.on('play', function () {
      self.trigger('play');
    });

    $video.on('pause', function () {
      self.trigger('pause');
    });

    $video.on('ended', function () {
      self.trigger('ended');
    });

    $video.on('timeupdate', function () {
      self.trigger('timeupdate', {
        currentTime: this.currentTime,
        duration: this.duration
      });
    });

    $video.on('error', function (e) {
      self.trigger('error', e);
    });

    this.$.append($video);
    this.video = $video[0];
  };

  /**
   * Get current time
   */
  C.prototype.getCurrentTime = function () {
    return this.video ? this.video.currentTime : 0;
  };

  /**
   * Get duration
   */
  C.prototype.getDuration = function () {
    return this.video ? this.video.duration : 0;
  };

  /**
   * Play video
   */
  C.prototype.play = function () {
    if (this.video) {
      this.video.play();
    }
  };

  /**
   * Pause video
   */
  C.prototype.pause = function () {
    if (this.video) {
      this.video.pause();
    }
  };

  /**
   * Seek to time
   */
  C.prototype.seek = function (time) {
    if (this.video) {
      this.video.currentTime = time;
    }
  };

  return C;
})(H5P.jQuery, H5P.EventDispatcher);