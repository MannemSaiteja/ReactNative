from db_configuration import db_connection, table_name
from flask import Flask, request, jsonify


app = Flask(__name__)


@app.route("/users", methods=['POST'])
def users():
    try:
        request_json = request.get_json()
        con = db_connection()
        cursor = con.cursor()
        if request_json:
            email = request_json.get("email", "")
            phone = request_json.get("phone", "")
            password = request_json.get("password", "")
            name = request_json.get("name", "")
            print(name, email, phone, password)
            cursor.execute(f'insert into {table_name} (name, email, phone, password) values(%s, %s, %s, %s)',(name, email, phone, password))
            con.commit()
            cursor.close()
            con.close()
            return jsonify({"message": "signup successful"})
        else:
            return jsonify({"message": "No data"})
    except Exception as e:
        # print("error: ", str(e))
        return jsonify({"message": f"error {str(e)}"})



@app.route("/login", methods=['POST'])
def login():
    try:
        request_json = request.get_json()
        con = db_connection()
        cursor = con.cursor()
        try:
            if request_json:
                email = str(request_json.get("email", ""))
                password = request_json.get("password", "")
                print(email, password)
                cursor.execute(f'select * from {table_name} where email = %s and password = %s', (email, password))
                user_data = cursor.fetchone()
                if user_data:
                    cursor.close()
                    con.close()
                    return jsonify({"success": True, "message": "login successful"})
                else:
                    return jsonify({"success": False, "message": "login failed"})
        except Exception as e:
            print("exception while logging in: ", str(e))
            return jsonify({"message loggin failed": f"error {str(e)}"})
    except Exception as e:
        return jsonify({"login failed message": f"error {str(e)}"})


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)