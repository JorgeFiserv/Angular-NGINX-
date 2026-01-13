angular.module("app").factory("UserService", [
  "$http",
  function ($http) {
    var apiUrl = "/api/users";
    return {
      getUsers: function () {
        return $http.get(apiUrl);
      },
      createUser: function (user) {
        return $http.post(apiUrl, user);
      },
      updateUser: function (userId, user) {
        return $http.put(apiUrl + "/" + userId, user);
      },
      deleteUser: function (userId) {
        return $http.delete(apiUrl + "/" + userId);
      },
    };
  },
]);
