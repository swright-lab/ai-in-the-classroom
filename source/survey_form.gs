/**
 * AI in the Classroom PD survey: makes the Google Form.
 * 1. Sign in to your school account and open script.google.com. Click New project.
 * 2. Delete what is there. Paste this whole file. Click Save.
 * 3. Click Run and approve the permissions.
 * 4. Open the Execution log. Copy the SURVEY LINK into js/links.js on the website.
 * 5. Open the EDIT link. Click Publish or the published settings and make sure all staff can respond.
 *    Check Settings, Responses: "Collect email addresses" must say "Do not collect."
 * Run it once. Each run makes a new form.
 */
function makeSurvey() {
  var form = FormApp.create('AI in the Classroom: Before We Start', true);
  try { form.setPublished(true); } catch (e) {}
  form.setCollectEmail(false);
  try { form.setLimitOneResponsePerUser(false); } catch (e) {}
  form.setAllowResponseEdits(false);
  form.setPublishingSummary(false);
  form.setDescription('Five questions, about two minutes. This form does not collect your name or email. Answers are used to shape today and plan what comes next. Please do not name students or coworkers.');
  form.setConfirmationMessage('Thank you. You can close this tab.');

  form.addCheckboxItem().setTitle('1. Which AI tools do you use for school work?')
    .setChoiceValues(['I do not use AI for school work', 'Gemini', 'Gemini Notebook (formerly NotebookLM)', 'ChatGPT', 'Claude', 'Microsoft Copilot', 'MagicSchool', 'Canva AI', 'Grammarly'])
    .showOtherOption(true).setRequired(true);
  pick(form, '2. Have you ever entered student names, grades or other student information into an AI tool?', ['Yes', 'No', 'Not sure']);
  pick(form, '3. Which is closest to where you are today?', ['I would rather not use AI', 'I am unsure or curious', 'I use it sometimes', 'I use it most weeks']);
  pick(form, '4. This school year, have you suspected a student used AI in a way you could not prove?', ['Yes, more than once', 'Yes, once', 'No', 'This does not fit the age I teach']);
  form.addParagraphTextItem().setTitle('5. What is your biggest question or concern about AI at school?')
    .setHelpText('Optional. Please leave out names.');

  Logger.log('SURVEY LINK (paste into js/links.js):\n' + form.getPublishedUrl());
  Logger.log('EDIT THE FORM AND SEE RESULTS:\n' + form.getEditUrl());
}
function pick(form, title, choices) {
  return form.addMultipleChoiceItem().setTitle(title).setChoiceValues(choices).setRequired(true);
}
