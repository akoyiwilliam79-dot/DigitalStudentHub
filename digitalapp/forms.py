from django import forms
from .models import Timetable


class TimetableForm(forms.ModelForm):

    class Meta:
        model = Timetable
        fields = ["title", "image"]

        widgets = {
            "title": forms.TextInput(
                attrs={
                    "class": "form-control",
                    "placeholder": "Enter timetable title",
                }
            ),

            "image": forms.ClearableFileInput(
                attrs={
                    "class": "form-control",
                    "accept": "image/*",
                }
            ),
        }