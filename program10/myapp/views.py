from django.shortcuts import render
from .models import Student, Course

# Home view showing courses and students enrolled
def home(request):
	courses = Course.objects.all()
	students = None
	if request.GET.get('course'):
		course_id = request.GET.get('course')
		students = Course.objects.get(id=course_id).student_set.all()
	return render(request, 'home.html', {'courses': courses, 'students': students})
