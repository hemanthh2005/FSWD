from django.db import models

# Course model
class Course(models.Model):
	name = models.CharField(max_length=50)

	def __str__(self):
		return self.name

# Student model with many-to-many relationship to Course
class Student(models.Model):
	name = models.CharField(max_length=50)
	courses = models.ManyToManyField(Course)

	def __str__(self):
		return self.name
