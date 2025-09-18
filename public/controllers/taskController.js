app.controller('TaskController', ['$scope', '$location', '$routeParams', 'TaskService', 
  function($scope, $location, $routeParams, TaskService) {
    
    $scope.tasks = [];
    $scope.task = {
      title: '',
      description: '',
      status: 'pending',
      priority: 'medium',
      dueDate: ''
    };
    $scope.statusOptions = ['pending', 'in-progress', 'completed'];
    $scope.priorityOptions = ['low', 'medium', 'high'];
    
    $scope.getAllTasks = function() {
      TaskService.getAllTasks()
        .then(function(response) {
          $scope.tasks = response.data;
        })
        .catch(function(error) {
          console.error('Error fetching tasks:', error);
          $scope.error = 'Failed to load tasks. Please try again.';
        });
    };
    
    $scope.getTask = function(id) {
      TaskService.getTaskById(id)
        .then(function(response) {
          $scope.task = response.data;
          if ($scope.task.dueDate) {
            $scope.task.dueDate = new Date($scope.task.dueDate);
          }
        })
        .catch(function(error) {
          console.error('Error fetching task:', error);
          $scope.error = 'Failed to load task. Please try again.';
        });
    };
    
    $scope.addTask = function() {

      var taskToSend = angular.copy($scope.task);
      
      console.log('Submitting task:', taskToSend);
      
      TaskService.createTask(taskToSend)
        .then(function(response) {
          console.log('Task created successfully:', response.data);
          $location.path('/');
        })
        .catch(function(error) {
          console.error('Error creating task:', error);

          if (error.data && error.data.message) {
            $scope.error = 'Error: ' + error.data.message;
          } else {
            $scope.error = 'Failed to create task. Please try again.';
          }
        });
    };
    
    $scope.updateTask = function() {
      var taskToUpdate = angular.copy($scope.task);

      TaskService.updateTask($routeParams.id, taskToUpdate)
        .then(function(response) {
          console.log('Task updated successfully:', response.data);
          $location.path('/');
        })
        .catch(function(error) {
          console.error('Error updating task:', error);
          if (error.data && error.data.message) {
            $scope.error = 'Error: ' + error.data.message;
          } else {
            $scope.error = 'Failed to update task. Please try again.';
          }
        });
    };
    
    $scope.deleteTask = function(id) {
      if (confirm('Are you sure you want to delete this task?')) {
        TaskService.deleteTask(id)
          .then(function() {
            $scope.getAllTasks();
          })
          .catch(function(error) {
            console.error('Error deleting task:', error);
            $scope.error = 'Failed to delete task. Please try again.';
          });
      }
    };
    
    if ($location.path() === '/') {
      $scope.getAllTasks();
    } else if ($location.path() === '/add') {
      $scope.task = {
        title: '',
        description: '',
        status: 'pending',
        priority: 'medium',
        dueDate: ''
      };
    } else if ($location.path().includes('/edit/')) {
      $scope.getTask($routeParams.id);
    }
  }
]); 