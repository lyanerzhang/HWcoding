def decorator_function(original_function):
    def wrapper(*args, **kwargs):
        print(args, kwargs)
        result = original_function(*args, **kwargs)
        return result
    return wrapper
@decorator_function
def target_function(arg1, arg2):
    print("xxxx")

target_function(1,2)