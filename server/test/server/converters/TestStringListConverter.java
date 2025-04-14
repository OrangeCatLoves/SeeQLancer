package server.converters;

import java.util.Arrays;
import java.util.Collections;
import java.util.List;

import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertTrue;

public class TestStringListConverter {

    private final StringListConverter converter = new StringListConverter();
    private final String STRING_1 = "string 1";
    private final String STRING_2 = "string 2";
    private final String STRING_3 = "string 3";
    private final String STRING_4 = "string 4";

    private final String CONVERTED_STRINGS = "string 1,string 2,string 3,string 4";

    @Test
    public void testConvertToDatabaseColumn_SingleString() {
        List<String> input = Arrays.asList(STRING_1);
        String result = converter.convertToDatabaseColumn(input);

        assertNotNull(result);
        assertEquals(STRING_1, result);
    }

    @Test
    public void testConvertToDatabaseColumn_MultipleStrings() {
        List<String> input = Arrays.asList(STRING_1, STRING_2, STRING_3, STRING_4);
        String result = converter.convertToDatabaseColumn(input);

        assertNotNull(result);
        assertEquals(result, CONVERTED_STRINGS);
    }

    @Test
    public void testConvertToDatabaseColumn_EmptyList() {
        List<String> input = Arrays.asList();
        String result = converter.convertToDatabaseColumn(input);

        assertNotNull(result);
        assertTrue(result.isEmpty());
    }

    @Test
    public void testConvertToDatabaseColumn_NullList() {
        List<String> input = null;
        String result = converter.convertToDatabaseColumn(input);

        assertNotNull(result);
        assertTrue(result.isEmpty());
    }

    @Test
    public void testConvertToEntityAttribute_NotNullAndNotEmptyList() {
        String input = CONVERTED_STRINGS;
        List<String> actualResult = converter.convertToEntityAttribute(input);

        List<String> expectedResult = Arrays.asList(STRING_1, STRING_2, STRING_3, STRING_4);

        assertNotNull(actualResult);
        assertEquals(expectedResult, actualResult);
    }

    @Test
    public void testConvertToEntityAttribute_NotNullAndEmptyList() {
        String input = "";
        List<String> actualResult = converter.convertToEntityAttribute(input);

        List<String> expectedResult = Arrays.asList();

        assertNotNull(actualResult);
        assertEquals(expectedResult, actualResult);
    }

    @Test
    public void testConvertToEntityAttribute_NullList() {
        String input = null;
        List<String> actualResult = converter.convertToEntityAttribute(input);

        List<String> expectedResult = Collections.emptyList();

        assertNotNull(actualResult);
        assertEquals(expectedResult, actualResult);
    }

}
