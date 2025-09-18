const app = angular.module('taskManager', ['ngRoute']);

app.config(['$routeProvider', function($routeProvider) {
  $routeProvider
    .when('/', {
      templateUrl: 'views/tasks.html',
      controller: 'TaskController'
    })
    .when('/add', {
      templateUrl: 'views/add-task.html',
      controller: 'TaskController'
    })
    .when('/edit/:id', {
      templateUrl: 'views/edit-task.html',
      controller: 'TaskController'
    })
    .otherwise({
      redirectTo: '/'
    });
}]);

app.filter('formatDate', function() {
  return function(date) {
    if (!date) return '';
    return new Date(date).toLocaleDateString();
  };
}); 