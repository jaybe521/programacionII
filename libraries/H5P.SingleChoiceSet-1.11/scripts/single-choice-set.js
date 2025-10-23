/**
 * Single Choice Set
 */
H5P.SingleChoiceSet = (function ($, EventDispatcher) {
  'use strict';

  /**
   * Constructor function.
   */
  function C(options, id) {
    var self = this;
    EventDispatcher.call(self);
    
    // Extend defaults with provided options
    this.options = $.extend(true, {}, {
      choices: [],
      question: '',
      behaviour: {
        timeout: 30,
        showSolutionsMessage: 'Show solution',
        retry: true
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

    // Create question
    this.createQuestion();
    
    // Create choices
    this.createChoices();
    
    // Create feedback
    this.createFeedback();
  };

  /**
   * Create wrapper element
   */
  C.prototype.createWrapper = function () {
    return '<div class="h5p-single-choice-set"></div>';
  };

  /**
   * Create question element
   */
  C.prototype.createQuestion = function () {
    var $question = $('<div class="h5p-question">' + this.options.question + '</div>');
    this.$.append($question);
  };

  /**
   * Create choices
   */
  C.prototype.createChoices = function () {
    var self = this;
    var $choices = $('<div class="h5p-choices"></div>');
    
    this.options.choices.forEach(function (choice, index) {
      var $choice = $('<div class="h5p-choice" data-index="' + index + '">' + choice.text + '</div>');
      $choice.on('click', function () {
        self.handleChoiceClick(index, choice.correct);
      });
      $choices.append($choice);
    });

    this.$.append($choices);
  };

  /**
   * Handle choice click
   */
  C.prototype.handleChoiceClick = function (choiceIndex, isCorrect) {
    var self = this;
    var $choices = this.$.find('.h5p-choice');
    
    // Disable all choices
    $choices.off('click');
    
    // Mark correct/incorrect
    $choices.each(function (index) {
      var $choice = $(this);
      if (index === choiceIndex) {
        $choice.addClass(isCorrect ? 'correct' : 'incorrect');
      } else if (self.options.choices[index].correct) {
        $choice.addClass('correct-answer');
      }
    });

    // Show feedback
    this.showFeedback(isCorrect);

    // Trigger event
    this.trigger('choice-selected', {
      choiceIndex: choiceIndex,
      correct: isCorrect
    });
  };

  /**
   * Show feedback
   */
  C.prototype.showFeedback = function (isCorrect) {
    var self = this;
    var message = isCorrect ? '¡Correcto!' : 'Incorrecto';
    var $feedback = $('<div class="h5p-feedback ' + (isCorrect ? 'success' : 'error') + '">' + message + '</div>');
    
    this.$.append($feedback);
    
    setTimeout(function () {
      $feedback.fadeOut(function () {
        $feedback.remove();
      });
    }, 3000);
  };

  /**
   * Create feedback element
   */
  C.prototype.createFeedback = function () {
    // This would create a feedback area if needed
  };

  return C;
})(H5P.jQuery, H5P.EventDispatcher);