import random

class PricePredictionModel:
    def predict(self, crop_name):
        try:
            prices = [round(random.uniform(100, 500), 2) for _ in range(7)]

            return {
                "success": True,
                "crop_name": crop_name,
                "prices": prices,
                "statistics": {
                    "min": min(prices),
                    "max": max(prices),
                    "avg": round(sum(prices) / len(prices), 2)
                }
            }

        except Exception as e:
            return {"success": False, "error": str(e)}
