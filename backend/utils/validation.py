def validate_input(data):
    ranges = {
        "N": (0, 140),
        "P": (5, 150),
        "K": (5, 205),
        "temperature": (0, 50),
        "humidity": (10, 100),
        "ph": (3.5, 9),
        "rainfall": (20, 300),
    }

    for key, (min_val, max_val) in ranges.items():
        if not (min_val <= data[key] <= max_val):
            return False, f"{key} must be between {min_val} and {max_val}"

    return True, None