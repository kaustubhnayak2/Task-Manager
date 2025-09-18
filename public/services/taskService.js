app.service('TaskService', ['$http', function($http) {
  const API_URL = '/api/tasks';
  
  this.getAllTasks = function() {
    return $http.get(API_URL);
  };
  
  this.getTaskById = function(id) {
    return $http.get(`${API_URL}/${id}`);
  };
  
  this.createTask = function(task) {
    return $http.post(API_URL, task);
  };
  
  this.updateTask = function(id, task) {
    return $http.put(`${API_URL}/${id}`, task);
  };
  
  this.deleteTask = function(id) {
    return $http.delete(`${API_URL}/${id}`);
  };
}]); 