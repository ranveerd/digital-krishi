from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from rest_framework.decorators import api_view
from rest_framework.response import Response
from django.db.models import Q, Count, Avg
from .models import FarmerQuery, predict_disease
from .models import FarmerProfile, FarmerQuery
from PIL import Image

@api_view(['GET'])
def officer_stats(request):
    stats = FarmerQuery.objects.values('assigned_to').annotate(
        total=Count('id'),
        resolved=Count('id', filter=Q(resolved=True)),
        avg_conf=Avg('confidence')
    )
    return Response({"officers": list(stats)})


import openai

# Set your OpenAI API key
openai.api_key = "your-api-key-here"  # Replace with your actual key


@api_view(['GET'])
def dashboard_stats(request):
    total = FarmerQuery.objects.count()
    escalated = FarmerQuery.objects.filter(escalated=True).count()
    resolved = FarmerQuery.objects.filter(resolved=True).count()
    common_diag = FarmerQuery.objects.values('diagnosis').annotate(count=Count('diagnosis')).order_by('-count')[:5]
    avg_conf = FarmerQuery.objects.aggregate(avg=Avg('confidence'))['avg']

    return Response({
        'total': total,
        'escalated': escalated,
        'resolved': resolved,
        'common_diagnoses': list(common_diag),
        'average_confidence': round(avg_conf or 0, 2)
    })

@csrf_exempt
def handle_query(request):
    if request.method == "POST":
        try:
            query = request.POST.get("query_text", "")
            image = request.FILES.get("image")

            response_text = ""
            confidence = 0.9
            escalated = False
            diagnosis = None

            # If image is uploaded, run image analysis
            if image:
                img = Image.open(image)
                diagnosis = predict_disease(img)
                response_text = f"ഫോട്ടോ വിശകലന പ്രകാരം: {diagnosis}. ദയവായി താഴെ പറയുന്ന ചികിത്സ സ്വീകരിക്കുക..."
            else:
                # If no image, use ChatGPT for text query
                response = openai.ChatCompletion.create(
                    model="gpt-3.5-turbo",
                    messages=[
                        {
                            "role": "system",
                            "content": "You are an agricultural expert helping farmers in Kerala. Respond in Malayalam if possible."
                        },
                        {
                            "role": "user",
                            "content": query
                        }
                    ]
                )
                response_text = response.choices[0].message.content

                # Basic escalation logic
                if "മാപ്പ്" in response_text or "sorry" in response_text.lower():
                    confidence = 0.3
                    escalated = True

            # Save to database
            saved_query = FarmerQuery.objects.create(
                query_text=query,
                response=response_text,
                confidence=confidence,
                escalated=escalated,
                image=image,
                diagnosis=diagnosis
            )

            return JsonResponse({
                "response": response_text,
                "confidence": confidence,
                "escalated": escalated,
                "diagnosis": diagnosis
            })

        except Exception as e:
            return JsonResponse({
                "error": "Something went wrong",
                "details": str(e)
            }, status=500)

    return JsonResponse({"error": "Invalid request method"}, status=405)

@api_view(['POST'])
def submit_feedback(request, pk):
    try:
        query = FarmerQuery.objects.get(pk=pk)
        query.feedback = request.data.get('feedback')
        query.save()
        return Response({"message": "Feedback saved"})
    except FarmerQuery.DoesNotExist:
        return Response({"error": "Query not found"}, status=404)


@api_view(['GET'])
def farmer_history(request, phone):
    try:
        farmer = FarmerProfile.objects.get(phone=phone)
        queries = FarmerQuery.objects.filter(farmer=farmer).order_by('-timestamp')
        data = [
            {
                "query_text": q.query_text,
                "response": q.response,
                "diagnosis": q.diagnosis,
                "timestamp": q.timestamp,
                "confidence": q.confidence,
                "escalated": q.escalated,
                "resolved": q.resolved
            }
            for q in queries
        ]
        return Response({"farmer": farmer.name, "history": data})
    except FarmerProfile.DoesNotExist:
        return Response({"error": "Farmer not found"}, status=404)
    


