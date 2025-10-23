/**
 * Interactive Video
 */
H5P.InteractiveVideo = (function ($, EventDispatcher) {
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

    // Create video element
    this.video = this.createVideo();
    this.$.append(this.video);

    // Create interactions container
    this.interactionsContainer = $('<div class="h5p-interactions"></div>');
    this.$.append(this.interactionsContainer);

    // Initialize interactions
    this.initializeInteractions();

    // Create summary if available
    if (this.options.summary && this.options.summary.task) {
      this.initializeSummary();
    }
  };

  /**
   * Create wrapper element
   */
  C.prototype.createWrapper = function () {
    return '<div class="h5p-interactive-video"></div>';
  };

  /**
   * Create video element
   */
  C.prototype.createVideo = function () {
    var self = this;
    var $video = $('<video controls></video>');
    
    // Add video sources
    if (this.options.video.sources) {
      this.options.video.sources.forEach(function (source) {
        $video.append('<source src="' + source.path + '" type="' + source.mime + '">');
      });
    }

    // Add event listeners
    $video.on('timeupdate', function () {
      self.checkInteractions();
    });

    return $video;
  };

  /**
   * Initialize interactions
   */
  C.prototype.initializeInteractions = function () {
    var self = this;
    
    if (this.options.interactions) {
      this.options.interactions.forEach(function (interaction, index) {
        self.createInteraction(interaction, index);
      });
    }
  };

  /**
   * Create individual interaction
   */
  C.prototype.createInteraction = function (interaction, index) {
    var self = this;
    var $interaction = $('<div class="h5p-interaction" data-index="' + index + '"></div>');
    
    // Create question based on type
    if (interaction.library === 'H5P.SingleChoiceSet') {
      this.createSingleChoiceQuestion(interaction, $interaction);
    }

    this.interactionsContainer.append($interaction);
  };

  /**
   * Create single choice question
   */
  C.prototype.createSingleChoiceQuestion = function (interaction, $container) {
    var self = this;
    var $question = $('<div class="h5p-question">' + interaction.params.question + '</div>');
    var $choices = $('<div class="h5p-choices"></div>');
    
    interaction.params.choices.forEach(function (choice, index) {
      var $choice = $('<div class="h5p-choice" data-index="' + index + '">' + choice.text + '</div>');
      $choice.on('click', function () {
        self.handleChoiceClick(interaction, index, choice.correct);
      });
      $choices.append($choice);
    });

    $container.append($question);
    $container.append($choices);
  };

  /**
   * Handle choice click
   */
  C.prototype.handleChoiceClick = function (interaction, choiceIndex, isCorrect) {
    var $choices = $('.h5p-choice');
    
    // Disable all choices
    $choices.off('click');
    
    // Mark correct/incorrect
    $choices.each(function (index) {
      var $choice = $(this);
      if (index === choiceIndex) {
        $choice.addClass(isCorrect ? 'correct' : 'incorrect');
      } else if (interaction.params.choices[index].correct) {
        $choice.addClass('correct-answer');
      }
    });

    // Show feedback
    if (isCorrect) {
      this.showFeedback('¡Correcto! ' + interaction.params.behaviour.showSolutionsMessage, 'success');
    } else {
      this.showFeedback('Incorrecto. ' + interaction.params.behaviour.showSolutionsMessage, 'error');
    }

    // Trigger event
    this.trigger('interaction-completed', {
      interaction: interaction,
      correct: isCorrect
    });
  };

  /**
   * Show feedback message
   */
  C.prototype.showFeedback = function (message, type) {
    var $feedback = $('<div class="h5p-feedback ' + type + '">' + message + '</div>');
    this.$.append($feedback);
    
    setTimeout(function () {
      $feedback.fadeOut(function () {
        $feedback.remove();
      });
    }, 3000);
  };

  /**
   * Check interactions at current time
   */
  C.prototype.checkInteractions = function () {
    // This would check if interactions should be shown at current video time
    // For simplicity, we'll show all interactions
  };

  /**
   * Initialize summary
   */
  C.prototype.initializeSummary = function () {
    var self = this;
    var $summary = $('<div class="h5p-summary"></div>');
    
    if (this.options.summary.task.params.intro) {
      $summary.append('<div class="h5p-summary-intro">' + this.options.summary.task.params.intro + '</div>');
    }

    this.$.append($summary);
  };

  return C;
})(H5P.jQuery, H5P.EventDispatcher);