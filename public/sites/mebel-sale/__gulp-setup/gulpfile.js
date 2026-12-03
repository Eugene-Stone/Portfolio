var _project_src    = '_mebel-sale-static';  // определяем директорию проекта и название
//var _project_url    = 'project.loc';  // определяем домен для proxy

// Команда на отдельную папку node_modules
// ln -s /Users/front-end_developer/node_modules
// После нее уже запуск gulp

// Установить базу
// /Applications/MAMP/Library/bin/mysql -u root -p shopware_xcite_db < shopware_xcite_db.sql
// пароль root
// test@example.com / shopware авторизация


var gulpversion   = '3'; // Gulp version: 3 or 4


var gulp       = require('gulp'), // Подключаем Gulp
	sass         = require('gulp-sass'),
	browserSync  = require('browser-sync'),
	concat       = require('gulp-concat'),
	uglify       = require('gulp-uglifyjs'),
	cssnano      = require('gulp-cssnano'),
	rename       = require('gulp-rename'),
	del          = require('del'),
	autoprefixer = require('gulp-autoprefixer');
	twig = require('gulp-twig');

// npm i --save-dev gulp-sass browser-sync gulp-concat gulp-uglifyjs gulp-cssnano gulp-rename del gulp-autoprefixer gulp-twig

var browserSync = require('browser-sync').create();
	gulp.task('browser-sync', function() {
		browserSync.init({
		//proxy: _project_url, // Директория для сервера (Proxy)
		server: {
			baseDir: _project_src // Директория для сервера
		},
		open: "external",
		notify: false,
	});
});


// Compile Twig templates to HTML
gulp.task('twig-compile', function() {
	return gulp.src( _project_src + '/_twig/*.twig')
	.pipe(twig())
	.pipe(gulp.dest( _project_src + ''))
	.pipe(browserSync.reload({stream: true}))
});


gulp.task('sass', function(){
	return gulp.src( _project_src + '/css/_sass/**/*.sass')
		.pipe(sass({outputStyle: 'expanded'}).on('error', sass.logError)) // Преобразуем Sass в CSS (compressed - Сжимает, expanded - Не сжимает)
		.pipe(autoprefixer(['last 95 versions', '> 1%', 'ie 8', 'ie 7'], { cascade: true }))
		.pipe(gulp.dest( _project_src + '/css'))
		.pipe(browserSync.reload({stream: true}))
	});


gulp.task('gulp-setup', function() {
	return gulp.src([
		'gulpfile.js', 
		'package.json',
		])
	.pipe(gulp.dest( _project_src + '/__gulp-setup'));
});



if (gulpversion == 3) {
	gulp.task('watch', ['browser-sync', 'sass'], function() {
		gulp.watch( _project_src + '/_twig/**/*.twig', ['twig-compile']);
		gulp.watch( _project_src + '/css/**/*.sass', ['sass']);
		gulp.watch( _project_src + '/img/**/*.svg', browserSync.reload);
		gulp.watch( _project_src + '/js/**/*.js', browserSync.reload);
		gulp.watch( _project_src + '/**/*.html', browserSync.reload);
		gulp.watch( _project_src + '/**/*.php', browserSync.reload);
	});


	// Сохраняем настройки проекта
	gulp.task('default', ['watch', 'gulp-setup']);
}



if (gulpversion == 4) {
	gulp.task('watch', function() {
		gulp.watch( _project_src + '/_twig/**/*.twig', gulp.parallel('twig-compile'));
		gulp.watch( _project_src + '/css/**/*.sass', gulp.parallel('sass'));

		gulp.watch( _project_src + '/img/**/*.svg').on('change', browserSync.reload);
		gulp.watch( _project_src + '/js/**/*.js').on('change', browserSync.reload);
		gulp.watch( _project_src + '/**/*.html').on('change', browserSync.reload);
		gulp.watch( _project_src + '/**/*.php').on('change', browserSync.reload);
	});

	// Сохраняем настройки проекта
	gulp.task('default', gulp.parallel('watch', 'browser-sync', 'gulp-setup'));
}

