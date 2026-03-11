/**
 * Copyright (C) 2015 Bonitasoft S.A.
 * Bonitasoft, 32 rue Gustave Eiffel - 38000 Grenoble
 * This program is free software: you can redistribute it and/or modify
 * it under the terms of the GNU General Public License as published by
 * the Free Software Foundation, either version 2.0 of the License, or
 * (at your option) any later version.
 * This program is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
 * GNU General Public License for more details.
 * You should have received a copy of the GNU General Public License
 * along with this program. If not, see <http://www.gnu.org/licenses/>.
 */
(function() {

  'use strict';

  var legacyDragAndDropModule = ['org', 'bonitasoft', 'dragAndDrop'].join('.');

  try {
    angular.module('org.kireibpm.dragAndDrop');
  } catch (error) {
    angular.module('org.kireibpm.dragAndDrop', [legacyDragAndDropModule]);
  }

  angular.module('bonitasoft.designer', [
    'bonitasoft.designer.route',
    'bonitasoft.designer.preview',
    'bonitasoft.designer.home',
    'bonitasoft.designer.custom-widget',
    'bonitasoft.designer.common.repositories',
    'bonitasoft.designer.common.services',
    'bonitasoft.designer.common.directives',
    'bonitasoft.designer.common.filters',
    'bonitasoft.designer.editor',
    'bonitasoft.designer.templates',
    'bonitasoft.designer.assets',
    'bonitasoft.designer.resolution',
    'bonitasoft.designer.i18n',
    'ngSanitize',
    'ui.router',
    'ui.bootstrap',
    'ui.ace',
    'org.kireibpm.dragAndDrop',
    'gettext',
    'ngUpload',
    'ngCookies',
    'ngAnimate',
    'angularMoment',
    'angularResizable'
  ]);
})();
