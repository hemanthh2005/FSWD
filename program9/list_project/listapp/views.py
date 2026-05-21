from django.shortcuts import render

# View to render fruits and students lists
def display_lists(request):
	fruits = ['Apple', 'Banana', 'Mango', 'Orange']
	students = ['Rahul', 'Anita', 'Kiran', 'Sneha']
	return render(request, 'listapp/index.html', {
		'fruits': fruits,
		'students': students
	})
