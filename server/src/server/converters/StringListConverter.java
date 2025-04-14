package server.converters;

import jakarta.persistence.AttributeConverter;
import jakarta.persistence.Converter;
import java.util.Arrays;
import java.util.Collections;
import java.util.List;
import java.util.stream.Collectors;

/**
 * JPA converter that handles the conversion between a list of strings and a single comma-separated string
 * for database storage.
 */
@Converter(autoApply = false)
public class StringListConverter implements AttributeConverter<List<String>, String> {

    /**
     * Converts a list of strings into a single comma-separated string for storing in the database.
     *
     * @param list List of strings to convert.
     * @return Comma-separated string representing the list, or an empty string if the list is null.
     */
    @Override
    public String convertToDatabaseColumn(List<String> list) {
        return list != null ? String.join(",", list) : "";
    }

    /**
     * Converts a comma-separated string from the database back into a list of strings.
     *
     * @param joined Comma-separated string to convert.
     * @return List of strings, or an empty list if the input is null or empty.
     */
    @Override
    public List<String> convertToEntityAttribute(String joined) {
        return (joined != null && !joined.isEmpty())
                ? Arrays.stream(joined.split(",")).map(String::trim).collect(Collectors.toList())
                : Collections.emptyList();
    }
}
