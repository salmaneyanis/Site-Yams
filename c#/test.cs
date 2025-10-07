using System;
using System.IO;
using System.Text.Json;

class Program
{
    public class Person
    {
        public string Name { get; set; }
        public int Age { get; set; }
    }

    static void Main()
    {
        // Créer un objet à sérialiser en JSON
        var person = new Person
        {
            "parameters":{
                "code":,
                "date":
            },
            "players": [
            {
                "id":,
                "pseudo": "Frank"
            },
            {
                "id":,
                
            }
            }]
            Name = "John Doe",
            Age = 30
        };

        // Sérialiser l'objet en une chaîne JSON
        string json = JsonSerializer.Serialize(person, new JsonSerializerOptions { WriteIndented = true });

        // Écrire la chaîne JSON dans un fichier
        string filePath = "person.json";
        File.WriteAllText(filePath, json);

        Console.WriteLine($"Fichier JSON créé : {filePath}");
    }
}
