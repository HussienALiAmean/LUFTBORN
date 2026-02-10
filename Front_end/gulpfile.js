const gulp = require('gulp');
const merge = require('gulp-merge-json');
const clean = require('gulp-clean');
const path = require('path');

const languages = ['en', 'fr', 'ar'];

function cleanI18n() {
  return gulp.src('public/i18n/*.json', { read: false, allowEmpty: true })
    .pipe(clean());
}

function mergeI18n() {
  return Promise.all(
    languages.map(lang =>
      gulp
        .src(`src/app/**/i18n/${lang}.json`)
        .pipe(
          merge({
            fileName: `${lang}.json`,
            edit: (json, file) => {
              const moduleName = path.basename(path.dirname(path.dirname(file.path)));
              return { [moduleName]: json };
            },
          })
        )
        .pipe(gulp.dest('public/i18n'))
    )
  );
}

exports.i18n = gulp.series(cleanI18n, mergeI18n);
