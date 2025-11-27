package lab25.ordermanagement.articles.services;

import lab25.ordermanagement.articles.dto.ArticleCreateDTO;
import lab25.ordermanagement.articles.dto.ArticleDTO;
import lab25.ordermanagement.articles.enums.ArticleType;
import lab25.ordermanagement.articles.mapper.ArticleMapper;
import lab25.ordermanagement.articles.models.ArticleEntity;
import lab25.ordermanagement.articles.repositories.ArticleRepository;
import lab25.ordermanagement.config.BaseTest;
import lab25.ordermanagement.config.ServiceTest;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.test.context.support.WithMockUser;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;

@ServiceTest
@WithMockUser(username = "admin", roles = {"ADMIN"})
@ExtendWith(MockitoExtension.class)
public class ArticleCreateServiceTest extends BaseTest {

    @Autowired
    private ArticleRepository articleRepository;

    @Autowired
    private ArticleMapper articleMapper;

    private ArticleCreateService articleCreateService;

    @BeforeEach
    void setUp() {
        articleCreateService = new ArticleCreateService(articleRepository, articleMapper);
    }

    @AfterEach
    void tearDown() {
        articleRepository.deleteAll();
    }

    @Test
    @WithMockUser(username = "admin", roles = {"ADMIN"})
    void createArticle_createsNewArticle() {

        ArticleCreateDTO createDTO = new ArticleCreateDTO(
                ArticleType.PHYSICAL_PRODUCT,
                "Test Article",
                "12345"
        );

        ArticleDTO result = articleCreateService.createArticle(createDTO);

        assertNotNull(result);
        assertEquals("Test Article", result.name());
        assertEquals(ArticleType.PHYSICAL_PRODUCT, result.type());
        assertEquals("12345", result.articleNumber());
        assertEquals(null, result.description());

        ArticleEntity savedArticle = articleRepository.findById(result.id()).orElseThrow();
        assertEquals("Test Article", savedArticle.getName());
        assertEquals(ArticleType.PHYSICAL_PRODUCT, savedArticle.getArticleType());
        assertEquals("12345", savedArticle.getArticleNumber());
        assertEquals(null, savedArticle.getDescription());
    }

    @Test
    @WithMockUser(username = "admin", roles = {"ADMIN"})
    void createArticle_withDigitalProduct_createsNewArticle() {

        ArticleCreateDTO createDTO = new ArticleCreateDTO(
                ArticleType.DIGITAL_PRODUCT,
                "Digital Article",
                "D-12345"
        );

        ArticleDTO result = articleCreateService.createArticle(createDTO);

        assertNotNull(result);
        assertEquals("Digital Article", result.name());
        assertEquals(ArticleType.DIGITAL_PRODUCT, result.type());
        assertEquals("D-12345", result.articleNumber());
        assertEquals(null, result.description());

        ArticleEntity savedArticle = articleRepository.findById(result.id()).orElseThrow();
        assertEquals("Digital Article", savedArticle.getName());
        assertEquals(ArticleType.DIGITAL_PRODUCT, savedArticle.getArticleType());
        assertEquals("D-12345", savedArticle.getArticleNumber());
        assertEquals(null, savedArticle.getDescription());
    }
}