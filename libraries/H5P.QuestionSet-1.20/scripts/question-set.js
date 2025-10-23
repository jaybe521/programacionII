/**
 * Question Set
 */
H5P.QuestionSet = (function ($, EventDispatcher) {
  'use strict';

  /**
   * Constructor function.
   */
  function C(options, id) {
    var self = this;
    EventDispatcher.call(self);
    
    // Extend defaults with provided options
    this.options = $.extend(true, {}, {
      questions: [],
      intro: '',
      outro: ''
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

    // Create questions
    this.createQuestions();

    // Create outro
    if (this.options.outro) {
      this.createOutro();
    }
  };

  /**
   * Create wrapper element
   */
  C.prototype.createWrapper = function () {
    return '<div class="h5p-question-set"></div>';
  };

  /**
   * Create intro
   */
  C.prototype.createIntro = function () {
    var $intro = $('<div class="h5p-intro">' + this.options.intro + '</div>');
    this.$.append($intro);
  };

  /**
   * Create questions
   */
  C.prototype.createQuestions = function () {
    var self = this;
    var $questions = $('<div class="h5p-questions"></div>');
    
    this.options.questions.forEach(function (question, index) {
      var $question = $('<div class="h5p-question-item" data-index="' + index + '"></div>');
      
      // Create question instance
      if (question.library === 'H5P.SingleChoiceSet') {
        var questionInstance = new H5P.SingleChoiceSet(question.params, question.subContentId);
        questionInstance.attach($question);
        
        // Listen for question events
        questionInstance.on('choice-selected', function (event) {
          self.handleQuestionAnswer(index, event.data.correct);
        });
      }
      
      $questions.append($question);
    });

    this.$.append($questions);
  };

  /**
   * Handle question answer
   */
  C.prototype.handleQuestionAnswer = function (questionIndex, correct) {
    // Trigger event
    this.trigger('question-answered', {
      questionIndex: questionIndex,
      correct: correct
    });
  };

  /**
   * Create outro
   */
  C.prototype.createOutro = function () {
    var $outro = $('<div class="h5p-outro">' + this.options.outro + '</div>');
    this.$.append($outro);
  };

  return C;
})(H5P.jQuery, H5P.EventDispatcher);