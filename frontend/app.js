angular.module("app", []);

angular.module("app").controller("MainController", [
  "UserService",
  function (UserService) {
    var vm = this;
    vm.users = [];

    UserService.getUsers()
      .then(function (response) {
        vm.users = response.data;
      })
      .catch(function (error) {
        console.error("Error loading users:", error);
      });
  },
]);
