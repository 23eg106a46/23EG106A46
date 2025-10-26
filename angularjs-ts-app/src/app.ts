import * as angular from 'angular';

interface IMyScope extends angular.IScope {
  message: string;
}

const app = angular.module('myApp', []);

app.controller('MainCtrl', function($scope: IMyScope) {
  $scope.message = 'Hello from AngularJS + TypeScript!';
});
